import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/** All purchase-request queries share the "purchasing" key prefix so one invalidation refreshes everything. */
export const purchasingKeys = {
  all: ["purchasing"] as const,
  list: ["purchasing", "requests"] as const,
  detail: (id: string) => ["purchasing", "request", id] as const,
  centralStockAll: ["purchasing", "central-stock"] as const,
  centralStock: (productIds: string[]) =>
    ["purchasing", "central-stock", [...productIds].sort().join(",")] as const,
};

async function fetchPurchaseRequests() {
  const { data, error } = await supabase
    .from("purchase_requests")
    .select("*, orders(order_number, status, branches(name)), purchase_request_items(id)")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return data;
}

export type PurchaseRequestRow = Awaited<ReturnType<typeof fetchPurchaseRequests>>[number];

export function usePurchaseRequestsOptions() {
  return queryOptions({ queryKey: purchasingKeys.list, queryFn: fetchPurchaseRequests });
}

export function usePurchaseRequests() {
  return useQuery(usePurchaseRequestsOptions());
}

async function fetchPurchaseRequest(id: string) {
  const { data, error } = await supabase
    .from("purchase_requests")
    .select(
      "*, orders(id, order_number, status, notes, created_at, branches(name)), purchase_request_items(*, products(name, sku, unit))",
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export type PurchaseRequestDetails = NonNullable<Awaited<ReturnType<typeof fetchPurchaseRequest>>>;
export type PurchaseRequestItem = PurchaseRequestDetails["purchase_request_items"][number];

export function usePurchaseRequest(id: string) {
  return useQuery({ queryKey: purchasingKeys.detail(id), queryFn: () => fetchPurchaseRequest(id) });
}

/** Current quantity in the central warehouse (stock row with branch_id = null) per product. */
export function useCentralStock(productIds: string[]) {
  return useQuery({
    queryKey: purchasingKeys.centralStock(productIds),
    enabled: productIds.length > 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("stock")
        .select("product_id, quantity")
        .is("branch_id", null)
        .in("product_id", productIds);
      if (error) throw error;
      return new Map(data.map((row) => [row.product_id, row.quantity]));
    },
  });
}
