import { t as supabase } from "./client-CYrU9eYM.mjs";
import { n as queryOptions, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/format-C9Tq2R2K.js
/** All purchase-request queries share the "purchasing" key prefix so one invalidation refreshes everything. */
var purchasingKeys = {
	all: ["purchasing"],
	list: ["purchasing", "requests"],
	detail: (id) => [
		"purchasing",
		"request",
		id
	],
	centralStockAll: ["purchasing", "central-stock"],
	centralStock: (productIds) => [
		"purchasing",
		"central-stock",
		[...productIds].sort().join(",")
	]
};
async function fetchPurchaseRequests() {
	const { data, error } = await supabase.from("purchase_requests").select("*, orders(order_number, status, branches(name)), purchase_request_items(id)").order("created_at", { ascending: false }).limit(500);
	if (error) throw error;
	return data;
}
function usePurchaseRequestsOptions() {
	return queryOptions({
		queryKey: purchasingKeys.list,
		queryFn: fetchPurchaseRequests
	});
}
function usePurchaseRequests() {
	return useQuery(usePurchaseRequestsOptions());
}
async function fetchPurchaseRequest(id) {
	const { data, error } = await supabase.from("purchase_requests").select("*, orders(id, order_number, status, notes, created_at, branches(name)), purchase_request_items(*, products(name, sku, unit))").eq("id", id).maybeSingle();
	if (error) throw error;
	return data;
}
function usePurchaseRequest(id) {
	return useQuery({
		queryKey: purchasingKeys.detail(id),
		queryFn: () => fetchPurchaseRequest(id)
	});
}
/** Current quantity in the central warehouse (stock row with branch_id = null) per product. */
function useCentralStock(productIds) {
	return useQuery({
		queryKey: purchasingKeys.centralStock(productIds),
		enabled: productIds.length > 0,
		queryFn: async () => {
			const { data, error } = await supabase.from("stock").select("product_id, quantity").is("branch_id", null).in("product_id", productIds);
			if (error) throw error;
			return new Map(data.map((row) => [row.product_id, row.quantity]));
		}
	});
}
var locale = () => i18n_default.language?.startsWith("fr") ? "fr-FR" : "ar-DZ";
var formatDate = (iso) => iso ? new Date(iso).toLocaleDateString(locale()) : "—";
var formatNumber = (value) => value === null || value === void 0 ? "—" : value.toLocaleString(locale(), { maximumFractionDigits: 3 });
var formatMoney = (value) => value === null || value === void 0 ? "—" : value.toLocaleString(locale(), {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
});
//#endregion
export { useCentralStock as a, purchasingKeys as i, formatMoney as n, usePurchaseRequest as o, formatNumber as r, usePurchaseRequests as s, formatDate as t };
