import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import i18n from "@/lib/i18n";
import { WarehouseError, isStockConstraintError } from "./errors";
import { fetchAvailableByProduct, transitionOrder } from "./orderTransitions";

const noteSelect =
  "id, bl_number, status, created_at, delivered_at, driver_id, branch_manager_id, order_id, driver:profiles!delivery_notes_driver_id_fkey(full_name), manager:profiles!delivery_notes_branch_manager_id_fkey(full_name), creator:profiles!delivery_notes_created_by_fkey(full_name), orders(order_number, notes, branches(name), order_items(id, requested_qty, products(name, sku, unit)))";

export function useDeliveryNotes() {
  return useQuery({
    queryKey: ["warehouse", "delivery-notes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("delivery_notes")
        .select(noteSelect)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}
export type DeliveryNote = NonNullable<ReturnType<typeof useDeliveryNotes>["data"]>[number];

const prepareSelect =
  "id, order_number, status, created_at, branches(name), creator:profiles!orders_created_by_fkey(full_name), purchase_requests(id, status), delivery_notes(id), order_items(id, product_id, requested_qty, products(name, sku, unit))";

/** Orders the warehouse is working on before a delivery note exists: approved, awaiting_purchase, preparing (+ ready_for_delivery without a note). */
export function useOrdersToPrepare() {
  return useQuery({
    queryKey: ["warehouse", "orders-to-prepare"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select(prepareSelect)
        .in("status", ["approved", "awaiting_purchase", "preparing", "ready_for_delivery"])
        .order("created_at", { ascending: true });
      if (error) throw error;
      // ready_for_delivery orders only appear here while they still have no delivery note (retry case)
      return data.filter((o) => o.status !== "ready_for_delivery" || o.delivery_notes.length === 0);
    },
  });
}
export type PrepareOrder = NonNullable<ReturnType<typeof useOrdersToPrepare>["data"]>[number];

/** An awaiting_purchase order can continue only when every (non-cancelled) purchase request is purchased. */
export function purchaseDone(order: Pick<PrepareOrder, "purchase_requests">) {
  const active = order.purchase_requests.filter((p) => p.status !== "cancelled");
  return active.length > 0 && active.every((p) => p.status === "purchased");
}

function useWarehouseMutation<TInput>(fn: (input: TInput) => Promise<void>) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSettled: () => {
      for (const key of ["warehouse", "orders", "purchasing", "office", "branch", "dashboard"])
        qc.invalidateQueries({ queryKey: [key] });
    },
  });
}

/** approved | awaiting_purchase (purchase finished) -> preparing */
export function useStartPreparing() {
  return useWarehouseMutation(async (order: PrepareOrder) => {
    if (order.status === "awaiting_purchase") {
      // re-check with fresh data, the screen may be old
      const { data, error } = await supabase
        .from("purchase_requests")
        .select("id, status")
        .eq("order_id", order.id);
      if (error) throw error;
      if (!purchaseDone({ purchase_requests: data })) throw new WarehouseError("PURCHASE_PENDING");
    }
    try {
      await transitionOrder(order.id, ["approved", "awaiting_purchase"], "preparing");
    } catch (error) {
      // The database reserves stock when an order becomes "preparing". If it refuses, the whole
      // update is rolled back, so the order keeps its previous status.
      if (isStockConstraintError(error))
        throw new WarehouseError("INSUFFICIENT_STOCK", await describeShortage(order));
      throw error;
    }
  });
}

/** Names the items that are short right now, e.g. "ورق (المطلوب 50، المتاح 20)". Never throws. */
async function describeShortage(order: PrepareOrder): Promise<string> {
  try {
    const available = await fetchAvailableByProduct();
    return order.order_items
      .filter((item) => Number(item.requested_qty) > (available.get(item.product_id) ?? 0))
      .map((item) =>
        i18n.t("warehouse.errors.shortageItem", {
          name: item.products?.name ?? "—",
          requested: Number(item.requested_qty).toLocaleString(i18n.language),
          available: (available.get(item.product_id) ?? 0).toLocaleString(i18n.language),
          interpolation: { escapeValue: false },
        }),
      )
      .join(i18n.t("warehouse.errors.listSeparator"));
  } catch {
    return "";
  }
}

/**
 * Creates the delivery note (status pending = waiting for the branch manager). The database fills
 * branch_manager_id and later keeps the order in sync with the note, so nothing else is written.
 * preparing -> ready_for_delivery first; if inserting the note fails the order stays
 * ready_for_delivery (it is NOT moved back to preparing, that would reserve stock a second time)
 * and shows up again in the "to prepare" list so the note can be created by retrying.
 */
export function useCreateDeliveryNote() {
  return useWarehouseMutation(async (order: PrepareOrder) => {
    const { count, error: countError } = await supabase
      .from("delivery_notes")
      .select("id", { count: "exact", head: true })
      .eq("order_id", order.id);
    if (countError) throw countError;
    if (count && count > 0) throw new WarehouseError("DUPLICATE_BL");
    if (order.status === "preparing")
      await transitionOrder(order.id, ["preparing"], "ready_for_delivery");
    const { error } = await supabase.from("delivery_notes").insert({ order_id: order.id });
    if (error) throw error;
  });
}
