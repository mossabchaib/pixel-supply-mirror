import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ClipboardCheck, ct as Check, d as ShoppingCart, t as X, z as Inbox } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as FormModal } from "./FormModal-CJ4n7KYM.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
import { t as Textarea } from "./textarea-BQLdszMX.mjs";
import { i as CardHeader, n as CardContent, t as Card } from "./card-Cgqt6B_E.mjs";
import { a as TableHead, n as TableBody, o as TableHeader, r as TableCell, s as TableRow, t as Table } from "./table-Csgulawm.mjs";
import { t as Badge } from "./badge-BJARe5zR.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
import { i as formatDate, n as WarehouseError, o as formatNumber, r as errorMessage, t as SectionTitle } from "./SectionTitle-BeD4QJZ-.mjs";
import { n as transitionOrder, t as fetchAvailableByProduct } from "./orderTransitions-Cvn7E_mZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/incoming-orders-CLCb9815.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var incomingSelect = "id, order_number, status, notes, created_at, branches(name), creator:profiles!orders_created_by_fkey(full_name), order_items(id, product_id, requested_qty, available_qty, products(name, sku, unit))";
/** Orders waiting for the warehouse manager: sent (not yet opened) and under_review. Oldest first. */
function useIncomingOrders() {
	return useQuery({
		queryKey: ["warehouse", "incoming-orders"],
		queryFn: async () => {
			const { data, error } = await supabase.from("orders").select(incomingSelect).in("status", ["sent", "under_review"]).order("created_at", { ascending: true });
			if (error) throw error;
			return data;
		}
	});
}
/** Live available quantity per product in the central warehouse (quantity - reserved). */
function useAvailableStock() {
	return useQuery({
		queryKey: ["warehouse", "available-stock"],
		queryFn: fetchAvailableByProduct
	});
}
/** Compares each order line with the available stock. */
function checkItems(order, available) {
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
			missing: Math.max(0, requested - stock)
		};
	});
}
function useWarehouseMutation(fn) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: fn,
		onSettled: () => {
			for (const key of [
				"warehouse",
				"orders",
				"purchasing",
				"office",
				"dashboard"
			]) qc.invalidateQueries({ queryKey: [key] });
		}
	});
}
/** sent -> under_review. Also stores the stock seen at review time in order_items.available_qty. */
function useStartReview() {
	return useWarehouseMutation(async (order) => {
		const available = await fetchAvailableByProduct();
		const failed = (await Promise.all(order.order_items.map((item) => supabase.from("order_items").update({ available_qty: available.get(item.product_id) ?? 0 }).eq("id", item.id)))).find((r) => r.error);
		if (failed?.error) throw failed.error;
		await transitionOrder(order.id, ["sent"], "under_review");
	});
}
/** under_review -> approved, only when every item is fully available right now. */
function useApproveOrder() {
	return useWarehouseMutation(async (order) => {
		if (checkItems(order, await fetchAvailableByProduct()).some((c) => c.missing > 0)) throw new WarehouseError("SHORTAGE");
		await transitionOrder(order.id, ["under_review"], "approved");
	});
}
/** sent | under_review -> rejected. The orders table has no reason column, so the reason is appended to notes. */
function useRejectOrder() {
	return useWarehouseMutation(async ({ order, reason }) => {
		const text = reason.trim();
		if (!text) throw new WarehouseError("REASON_REQUIRED");
		const notes = [order.notes, i18n_default.t("warehouse.orders.rejectionNote", {
			reason: text,
			interpolation: { escapeValue: false }
		})].filter(Boolean).join("\n");
		await transitionOrder(order.id, ["sent", "under_review"], "rejected", { notes });
	});
}
/**
* under_review -> awaiting_purchase and creates a purchase request for the missing quantities.
* The status change goes first (it is conditional, so it also guards against double submits);
* if creating the request fails the order is moved back to under_review.
*/
function useCreatePurchaseRequest() {
	return useWarehouseMutation(async ({ order, notes }) => {
		const missing = checkItems(order, await fetchAvailableByProduct()).filter((c) => c.missing > 0);
		if (missing.length === 0) throw new WarehouseError("NO_SHORTAGE");
		await transitionOrder(order.id, ["under_review"], "awaiting_purchase");
		try {
			const { data: request, error } = await supabase.from("purchase_requests").insert({
				order_id: order.id,
				notes: notes.trim() || null
			}).select("id").single();
			if (error) throw error;
			const { error: itemsError } = await supabase.from("purchase_request_items").insert(missing.map((m) => ({
				purchase_request_id: request.id,
				product_id: m.productId,
				required_qty: m.missing
			})));
			if (itemsError) throw itemsError;
		} catch (error) {
			await transitionOrder(order.id, ["awaiting_purchase"], "under_review").catch(() => void 0);
			throw error;
		}
	});
}
function OrderReviewCard({ order, available }) {
	const { t } = useTranslation();
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [text, setText] = (0, import_react.useState)("");
	const startReview = useStartReview();
	const approve = useApproveOrder();
	const reject = useRejectOrder();
	const purchase = useCreatePurchaseRequest();
	const checks = checkItems(order, available);
	const missing = checks.filter((c) => c.missing > 0);
	const allAvailable = missing.length === 0;
	const reviewing = order.status === "under_review";
	const busy = startReview.isPending || approve.isPending || reject.isPending || purchase.isPending;
	const close = () => {
		setDialog(null);
		setText("");
	};
	const onError = (error) => toast.error(errorMessage(error, t));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex flex-row flex-wrap items-center justify-between gap-3 space-y-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/orders/$id",
						params: { id: order.id },
						className: "font-semibold text-primary hover:underline",
						dir: "ltr",
						children: order.order_number
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							order.branches?.name ?? "—",
							" · ",
							formatDate(order.created_at)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("warehouse.orders.createdBy", { name: order.creator?.full_name || "—" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-start",
						children: t("warehouse.orders.product")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-start",
						children: t("warehouse.orders.requested")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-start",
						children: t("warehouse.orders.available")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-start",
						children: t("warehouse.orders.availability")
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: checks.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
						formatNumber(c.requested),
						" ",
						c.unit
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
						formatNumber(c.available),
						" ",
						c.unit
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.missing > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "destructive",
						children: t("warehouse.orders.missing", { qty: formatNumber(c.missing) })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						children: t("warehouse.orders.enough")
					}) })
				] }, c.id)) })] }),
				order.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-line rounded-md bg-muted p-3 text-sm text-muted-foreground",
					children: order.notes
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [!reviewing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "gap-2",
						disabled: busy,
						onClick: () => startReview.mutate(order, {
							onSuccess: () => toast.success(t("warehouse.orders.reviewStarted")),
							onError
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {}),
							" ",
							t("warehouse.orders.startReview")
						]
					}) : allAvailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "gap-2",
						disabled: busy,
						onClick: () => approve.mutate(order, {
							onSuccess: () => toast.success(t("warehouse.orders.approved")),
							onError
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
							" ",
							t("warehouse.orders.approve")
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "gap-2",
						disabled: busy,
						onClick: () => setDialog("purchase"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {}),
							" ",
							t("warehouse.orders.createPurchase")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "gap-2 text-destructive",
						disabled: busy,
						onClick: () => setDialog("reject"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}),
							" ",
							t("warehouse.orders.reject")
						]
					})]
				})
			]
		}),
		dialog === "reject" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
			open: true,
			onOpenChange: (open) => !open && close(),
			title: t("warehouse.orders.rejectTitle", { number: order.order_number }),
			description: t("warehouse.orders.rejectHint"),
			busy: reject.isPending,
			onSubmit: () => {
				if (!text.trim()) return void toast.error(t("warehouse.errors.reasonRequired"));
				reject.mutate({
					order,
					reason: text
				}, {
					onSuccess: () => {
						toast.success(t("warehouse.orders.rejected"));
						close();
					},
					onError
				});
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "reject-reason",
					children: t("warehouse.orders.reason")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "reject-reason",
					value: text,
					onChange: (e) => setText(e.target.value),
					rows: 4,
					autoFocus: true
				})]
			})
		}),
		dialog === "purchase" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormModal, {
			open: true,
			onOpenChange: (open) => !open && close(),
			title: t("warehouse.orders.purchaseTitle", { number: order.order_number }),
			description: t("warehouse.orders.purchaseHint"),
			busy: purchase.isPending,
			onSubmit: () => purchase.mutate({
				order,
				notes: text
			}, {
				onSuccess: () => {
					toast.success(t("warehouse.orders.purchaseCreated"));
					close();
				},
				onError
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1 text-sm",
				children: missing.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex justify-between rounded-md bg-muted px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium",
						children: [
							formatNumber(m.missing),
							" ",
							m.unit
						]
					})]
				}, m.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "purchase-notes",
					children: t("warehouse.orders.purchaseNotes")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "purchase-notes",
					value: text,
					onChange: (e) => setText(e.target.value),
					rows: 3
				})]
			})]
		})
	] });
}
function IncomingOrdersPage() {
	const { t } = useTranslation();
	const orders = useIncomingOrders();
	const stock = useAvailableStock();
	const title = t("nav.incomingOrders");
	const subtitle = t("warehouse.orders.subtitle");
	if (orders.isLoading || stock.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (orders.isError || stock.isError || !orders.data || !stock.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: t("common.error"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: () => {
				orders.refetch();
				stock.refetch();
			},
			children: t("common.retry")
		})
	})] });
	const sent = orders.data.filter((o) => o.status === "sent").length;
	const reviewing = orders.data.length - sent;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-content space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					title: t("warehouse.orders.newCount"),
					value: formatNumber(sent),
					icon: Inbox
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					title: t("warehouse.orders.reviewCount"),
					value: formatNumber(reviewing),
					icon: ClipboardCheck
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: t("nav.incomingOrders") }),
			orders.data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("warehouse.orders.empty"),
				description: t("warehouse.orders.emptyBody")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: orders.data.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderReviewCard, {
					order,
					available: stock.data
				}, order.id))
			})
		]
	})] });
}
var SplitComponent = IncomingOrdersPage;
//#endregion
export { SplitComponent as component };
