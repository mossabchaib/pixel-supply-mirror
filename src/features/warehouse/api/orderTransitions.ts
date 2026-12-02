import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { WarehouseError } from "./errors";

export type OrderStatus = Database["public"]["Enums"]["order_status"];
type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];

/**
 * Moves an order from one of the `from` statuses to `to`.
 * The update is conditional on the current status, so a stale screen (or a double click)
 * can never push an order through the flow twice. Throws STALE when nothing matched.
 */
export async function transitionOrder(
  id: string,
  from: OrderStatus[],
  to: OrderStatus,
  extra: OrderUpdate = {},
) {
  const { data, error } = await supabase
    .from("orders")
    .update({ ...extra, status: to })
    .eq("id", id)
    .in("status", from)
    .select("id");
  if (error) throw error;
  if (!data || data.length === 0) throw new WarehouseError("STALE");
}

/** Central warehouse stock = rows with branch_id IS NULL. Returns available (= quantity - reserved) per product. */
export async function fetchAvailableByProduct(): Promise<Map<string, number>> {
  const { data, error } = await supabase
    .from("stock")
    .select("product_id, quantity, reserved_quantity")
    .is("branch_id", null);
  if (error) throw error;
  const map = new Map<string, number>();
  for (const row of data)
    map.set(row.product_id, Math.max(0, Number(row.quantity) - Number(row.reserved_quantity)));
  return map;
}
