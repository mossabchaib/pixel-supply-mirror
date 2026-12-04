import { t as supabase } from "./client-CYrU9eYM.mjs";
import { n as WarehouseError } from "./SectionTitle-BeD4QJZ-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orderTransitions-Cvn7E_mZ.js
/**
* Moves an order from one of the `from` statuses to `to`.
* The update is conditional on the current status, so a stale screen (or a double click)
* can never push an order through the flow twice. Throws STALE when nothing matched.
*/
async function transitionOrder(id, from, to, extra = {}) {
	const { data, error } = await supabase.from("orders").update({
		...extra,
		status: to
	}).eq("id", id).in("status", from).select("id");
	if (error) throw error;
	if (!data || data.length === 0) throw new WarehouseError("STALE");
}
/** Central warehouse stock = rows with branch_id IS NULL. Returns available (= quantity - reserved) per product. */
async function fetchAvailableByProduct() {
	const { data, error } = await supabase.from("stock").select("product_id, quantity, reserved_quantity").is("branch_id", null);
	if (error) throw error;
	const map = /* @__PURE__ */ new Map();
	for (const row of data) map.set(row.product_id, Math.max(0, Number(row.quantity) - Number(row.reserved_quantity)));
	return map;
}
//#endregion
export { transitionOrder as n, fetchAvailableByProduct as t };
