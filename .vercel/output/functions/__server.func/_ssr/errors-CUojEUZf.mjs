import { t as supabase } from "./client-CYrU9eYM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { t as Input } from "./input-CZ3u9afb.mjs";
import { H as Hash, l as Trash2, w as Package, x as Plus } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { a as useQueryClient, n as queryOptions, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { a as isUuid } from "./format-DD21hmOe.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-IlwsC7mc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/errors-CUojEUZf.js
var import_jsx_runtime = require_jsx_runtime();
var orderKeys = {
	all: ["orders"],
	detail: (id) => [
		"orders",
		"detail",
		id
	],
	items: (id) => [
		"orders",
		"items",
		id
	],
	purchaseRequests: (id) => [
		"orders",
		"purchase-requests",
		id
	],
	deliveryNotes: (id) => [
		"orders",
		"delivery-notes",
		id
	],
	history: (id) => [
		"orders",
		"history",
		id
	],
	branches: ["orders", "branches"],
	products: ["orders", "products"]
};
/** Refresh everything that may display an order (call after any order mutation). */
function invalidateOrderQueries(qc) {
	return Promise.all([
		"orders",
		"office",
		"dashboard",
		"warehouse",
		"purchasing",
		"branch"
	].map((prefix) => qc.invalidateQueries({ queryKey: [prefix] })));
}
var ORDER_SELECT = "*, branch:branches(name), creator:profiles!orders_created_by_fkey(full_name)";
var ITEM_SELECT = "*, product:products(name, sku, unit)";
function orderOptions(id) {
	return queryOptions({
		queryKey: orderKeys.detail(id ?? ""),
		enabled: !!id,
		queryFn: async () => {
			if (!isUuid(id)) return null;
			const { data, error } = await supabase.from("orders").select(ORDER_SELECT).eq("id", id).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
}
/** One order with branch name and creator name. `data === null` means: not found or not readable (RLS). */
function useOrder(id) {
	return useQuery(orderOptions(id));
}
function useOrderItems(id) {
	return useQuery({
		queryKey: orderKeys.items(id ?? ""),
		enabled: isUuid(id),
		queryFn: async () => {
			const { data, error } = await supabase.from("order_items").select(ITEM_SELECT).eq("order_id", id).order("id");
			if (error) throw error;
			return data;
		}
	});
}
/** Purchase requests linked to the order. RLS: only admin, warehouse_manager, purchasing_officer get rows. */
function useOrderPurchaseRequests(id, enabled = true) {
	return useQuery({
		queryKey: orderKeys.purchaseRequests(id ?? ""),
		enabled: isUuid(id) && enabled,
		queryFn: async () => {
			const { data, error } = await supabase.from("purchase_requests").select("id, status, created_at").eq("order_id", id).order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
}
/** Delivery notes linked to the order. RLS: admin, warehouse_manager, office_employee, branch_manager (own branch). */
function useOrderDeliveryNotes(id, enabled = true) {
	return useQuery({
		queryKey: orderKeys.deliveryNotes(id ?? ""),
		enabled: isUuid(id) && enabled,
		queryFn: async () => {
			const { data, error } = await supabase.from("delivery_notes").select("id, bl_number, status, created_at").eq("order_id", id).order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
}
/** Status history from activity_log. RLS: admin only (pass enabled=false for other roles). */
function useOrderHistory(id, enabled = true) {
	return useQuery({
		queryKey: orderKeys.history(id ?? ""),
		enabled: isUuid(id) && enabled,
		queryFn: async () => {
			const { data, error } = await supabase.from("activity_log").select("id, created_at, details, actor:profiles!activity_log_user_id_fkey(full_name)").eq("entity", "orders").eq("action", "status_changed").eq("entity_id", id).order("created_at", { ascending: true });
			if (error) throw error;
			return data;
		}
	});
}
function useBranches() {
	return useQuery({
		queryKey: orderKeys.branches,
		queryFn: async () => {
			const { data, error } = await supabase.from("branches").select("id, name").eq("is_active", true).order("name");
			if (error) throw error;
			return data;
		}
	});
}
function useActiveProducts() {
	return useQuery({
		queryKey: orderKeys.products,
		queryFn: async () => {
			const { data, error } = await supabase.from("products").select("id, name, sku, unit").eq("is_active", true).order("name");
			if (error) throw error;
			return data;
		}
	});
}
/**
* Change the status of an order.
* - `from` (optional) guards against concurrent changes: the update only applies if the status is still `from`.
* - Throws if RLS or the guard blocks the update (Postgres returns 0 rows instead of an error).
*/
function useUpdateOrderStatus() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, status, from }) => {
			let query = supabase.from("orders").update({ status }).eq("id", id);
			if (from) query = query.eq("status", from);
			const { data, error } = await query.select("id");
			if (error) throw error;
			if (!data || data.length === 0) throw new Error("orders.updateBlocked");
		},
		onSettled: () => invalidateOrderQueries(qc)
	});
}
/** Delete an order (RLS: admin, or office employee on own drafts). Items are removed by ON DELETE CASCADE. */
function useDeleteOrder() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			const { data, error } = await supabase.from("orders").delete().eq("id", id).select("id");
			if (error) throw error;
			if (!data || data.length === 0) throw new Error("orders.deleteBlocked");
		},
		onSettled: () => invalidateOrderQueries(qc)
	});
}
/**
* Create an order.
* Flow required by the DB trigger (it notifies the warehouse only on draft -> sent):
* 1) INSERT order as draft  2) INSERT items (rollback = delete the draft on failure)  3) if `send`, UPDATE status to sent.
* If step 3 fails the draft is kept and `sent` is false in the result.
*/
function useCreateOrder() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			const { data: order, error: orderError } = await supabase.from("orders").insert({
				branch_id: input.branch_id,
				notes: input.notes,
				status: "draft"
			}).select("id, order_number").single();
			if (orderError) throw orderError;
			const { error: itemsError } = await supabase.from("order_items").insert(input.items.map((item) => ({
				...item,
				order_id: order.id
			})));
			if (itemsError) {
				await supabase.from("orders").delete().eq("id", order.id);
				throw itemsError;
			}
			if (!input.send) return {
				order,
				sent: false,
				sendFailed: false
			};
			const { data: updated, error: sendError } = await supabase.from("orders").update({ status: "sent" }).eq("id", order.id).eq("status", "draft").select("id");
			if (sendError || !updated || updated.length === 0) return {
				order,
				sent: false,
				sendFailed: true
			};
			return {
				order,
				sent: true,
				sendFailed: false
			};
		},
		onSettled: () => invalidateOrderQueries(qc)
	});
}
/**
* Edit a draft: notes + items. Only applies while the order is still a draft.
* Items are upserted (unique order_id + product_id) and removed products are deleted afterwards,
* so a failure never leaves the order without items.
*/
function useUpdateDraftOrder() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			const { data: updated, error: notesError } = await supabase.from("orders").update({ notes: input.notes }).eq("id", input.id).eq("status", "draft").select("id");
			if (notesError) throw notesError;
			if (!updated || updated.length === 0) throw new Error("orders.notDraft");
			const { error: upsertError } = await supabase.from("order_items").upsert(input.items.map((item) => ({
				...item,
				order_id: input.id
			})), { onConflict: "order_id,product_id" });
			if (upsertError) throw upsertError;
			const keep = input.items.map((item) => item.product_id).join(",");
			const { error: deleteError } = await supabase.from("order_items").delete().eq("order_id", input.id).not("product_id", "in", `(${keep})`);
			if (deleteError) throw deleteError;
		},
		onSettled: () => invalidateOrderQueries(qc)
	});
}
var counter = 0;
function newDraftItem(productId = "", quantity = "") {
	counter += 1;
	return {
		key: `row-${counter}`,
		productId,
		quantity
	};
}
/** Returns an Arabic error message, or null when the items are valid. */
function validateDraftItems(items, t) {
	if (items.length === 0) return t("orders.validation.noItems");
	if (items.some((item) => !item.productId)) return t("orders.validation.noProduct");
	if (items.some((item) => !(Number(item.quantity) > 0))) return t("orders.validation.badQty");
	if (new Set(items.map((item) => item.productId)).size !== items.length) return t("orders.validation.duplicate");
	return null;
}
function toItemInputs(items) {
	return items.map((item) => ({
		product_id: item.productId,
		requested_qty: Number(item.quantity)
	}));
}
/** Dynamic list of order lines. A product can appear only once (UNIQUE(order_id, product_id)). */
function OrderItemsEditor({ items, onChange, products, error }) {
	const { t } = useTranslation();
	const used = new Set(items.map((item) => item.productId).filter(Boolean));
	const canAdd = products.some((product) => !used.has(product.id));
	const update = (key, patch) => onChange(items.map((item) => item.key === key ? {
		...item,
		...patch
	} : item));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("orders.editor.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("orders.editor.subtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground",
					children: items.length
				})]
			}),
			items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: items.map((item, index) => {
					const product = products.find((p) => p.id === item.productId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group rounded-2xl border bg-card p-4 transition-colors hover:border-primary/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-xs font-semibold tabular-nums text-muted-foreground",
										children: index + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("orders.editor.itemNumber", { number: index + 1 })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "icon",
									title: t("orders.editor.removeItem"),
									"aria-label": t("orders.editor.removeItem"),
									onClick: () => onChange(items.filter((i) => i.key !== item.key)),
									className: "h-8 w-8 rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-4 sm:grid-cols-[1fr_180px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs text-muted-foreground",
										children: t("orders.fields.product")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: item.productId,
										onValueChange: (value) => update(item.key, { productId: value }),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "h-11 rounded-xl bg-background",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("orders.editor.productPlaceholder") })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: products.filter((p) => p.id === item.productId || !used.has(p.id)).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: p.id,
											children: [
												p.name,
												" (",
												p.sku,
												")"
											]
										}, p.id)) })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs text-muted-foreground",
											children: t("orders.fields.quantity")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: "0",
												step: "any",
												inputMode: "decimal",
												value: item.quantity,
												onChange: (e) => update(item.key, { quantity: e.target.value }),
												className: "h-11 rounded-xl ps-9 pe-3"
											})]
										}),
										product?.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: product.unit
										})
									]
								})]
							}),
							product && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-2 border-t pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: product.sku
								})]
							})
						]
					}, item.key);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/20 px-4 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: t("orders.editor.empty")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: t("orders.editor.emptyHint")
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-destructive",
					children: error
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				disabled: !canAdd,
				onClick: () => onChange([...items, newDraftItem()]),
				className: "h-11 w-full gap-2 rounded-xl border-dashed hover:border-primary/40 hover:bg-primary/5 sm:w-auto sm:px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), t("orders.editor.addItem")]
			})
		]
	});
}
var known = {
	"orders.updateBlocked": "orders.errors.updateBlocked",
	"orders.deleteBlocked": "orders.errors.deleteBlocked",
	"orders.notDraft": "orders.errors.notDraft",
	"orders.noItems": "orders.errors.noItems"
};
/** Arabic message for an error. Known app errors are translated; raw database errors are only logged. */
function errorText(t, error, fallback) {
	const key = known[error instanceof Error ? error.message : ""];
	if (key) return t(key);
	console.error(error);
	return fallback;
}
//#endregion
export { useActiveProducts as a, useDeleteOrder as c, useOrderHistory as d, useOrderItems as f, validateDraftItems as g, useUpdateOrderStatus as h, toItemInputs as i, useOrder as l, useUpdateDraftOrder as m, errorText as n, useBranches as o, useOrderPurchaseRequests as p, newDraftItem as r, useCreateOrder as s, OrderItemsEditor as t, useOrderDeliveryNotes as u };
