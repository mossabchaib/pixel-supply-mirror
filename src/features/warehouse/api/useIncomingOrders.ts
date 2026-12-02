import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import i18n from "@/lib/i18n";
import { WarehouseError } from "./errors";
import { fetchAvailableByProduct, transitionOrder } from "./orderTransitions";

const incomingSelect =
  "id, order_number, status, notes, created_at, branches(name), creator:profiles!orders_created_by_fkey(full_name), order_items(id, product_id, requested_qty, available_qty, products(name, sku, unit))";

/** Orders waiting for the warehouse manager: sent (not yet opened) and under_review. Oldest first. */
export function useIncomingOrders() {
  return useQuery({
    queryKey: ["warehouse", "incoming-orders"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select(incomingSelect)
        .in("status", ["sent", "under_review"])
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
}
export type IncomingOrder = NonNullable<ReturnType<typeof useIncomingOrders>["data"]>[number];

/** Live available quantity per product in the central warehouse (quantity - reserved). */
export function useAvailableStock() {
  return useQuery({ queryKey: ["warehouse", "available-stock"], queryFn: fetchAvailableByProduct });
}

export type ItemCheck = {
  id: string;
  productId: string;
  name: string;
  unit: string;
  requested: number;
  available: number;
  missing: number;
};

/** Compares each order line with the available stock. */
export function checkItems(order: IncomingOrder, available: Map<string, number>): ItemCheck[] {
  return order.order_items.map((item) => {
    const requested = Number(item.requested_qty);
    const stock = available.get(item.product_id) ?? 0;
    return {
      id: item.id,
      productId: item.product_id,
      name: item.products?.name ?? "—",
      unit: item.products?.unit ?? "",
      requested,
      available: stock,
      missing: Math.max(0, requested - stock),
    };
  });
}

function useWarehouseMutation<TInput>(fn: (input: TInput) => Promise<void>) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSettled: () => {
      for (const key of ["warehouse", "orders", "purchasing", "office", "dashboard"])
        qc.invalidateQueries({ queryKey: [key] });
    },
  });
}

/** sent -> under_review. Also stores the stock seen at review time in order_items.available_qty. */
export function useStartReview() {
  return useWarehouseMutation(async (order: IncomingOrder) => {
    const available = await fetchAvailableByProduct();
    const results = await Promise.all(
      order.order_items.map((item) =>
        supabase
          .from("order_items")
          .update({ available_qty: available.get(item.product_id) ?? 0 })
          .eq("id", item.id),
      ),
    );
    const failed = results.find((r) => r.error);
    if (failed?.error) throw failed.error;
    await transitionOrder(order.id, ["sent"], "under_review");
  });
}

/** under_review -> approved, only when every item is fully available right now. */
export function useApproveOrder() {
  return useWarehouseMutation(async (order: IncomingOrder) => {
    const checks = checkItems(order, await fetchAvailableByProduct());
    if (checks.some((c) => c.missing > 0)) throw new WarehouseError("SHORTAGE");
    await transitionOrder(order.id, ["under_review"], "approved");
  });
}

/** sent | under_review -> rejected. The orders table has no reason column, so the reason is appended to notes. */
export function useRejectOrder() {
  return useWarehouseMutation(
    async ({ order, reason }: { order: IncomingOrder; reason: string }) => {
      const text = reason.trim();
      if (!text) throw new WarehouseError("REASON_REQUIRED");
      const notes = [
        order.notes,
        i18n.t("warehouse.orders.rejectionNote", {
          reason: text,
          interpolation: { escapeValue: false },
        }),
      ]
        .filter(Boolean)
        .join("\n");
      await transitionOrder(order.id, ["sent", "under_review"], "rejected", { notes });
    },
  );
}

/**
 * under_review -> awaiting_purchase and creates a purchase request for the missing quantities.
 * The status change goes first (it is conditional, so it also guards against double submits);
 * if creating the request fails the order is moved back to under_review.
 */
export function useCreatePurchaseRequest() {
  return useWarehouseMutation(async ({ order, notes }: { order: IncomingOrder; notes: string }) => {
    const missing = checkItems(order, await fetchAvailableByProduct()).filter((c) => c.missing > 0);
    if (missing.length === 0) throw new WarehouseError("NO_SHORTAGE");
    await transitionOrder(order.id, ["under_review"], "awaiting_purchase");
    try {
      const { data: request, error } = await supabase
        .from("purchase_requests")
        .insert({ order_id: order.id, notes: notes.trim() || null })
        .select("id")
        .single();
      if (error) throw error;
      const { error: itemsError } = await supabase.from("purchase_request_items").insert(
        missing.map((m) => ({
          purchase_request_id: request.id,
          product_id: m.productId,
          required_qty: m.missing,
        })),
      );
      if (itemsError) throw itemsError;
    } catch (error) {
      await transitionOrder(order.id, ["awaiting_purchase"], "under_review").catch(() => undefined);
      throw error;
    }
  });
}
