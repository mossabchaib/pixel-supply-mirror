import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { J as Eye, K as FilePlusCorner, O as PackageCheck, y as Printer } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogFooter, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-86svA3Hw.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as FormModal } from "./FormModal-CJ4n7KYM.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
import { t as OrderTimeline } from "./OrderTimeline-Bjz6p-1E.mjs";
import { n as CardContent, t as Card } from "./card-Cgqt6B_E.mjs";
import { a as TableHead, n as TableBody, o as TableHeader, r as TableCell, s as TableRow, t as Table } from "./table-Csgulawm.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { a as formatDateTime, i as formatDate, n as WarehouseError, o as formatNumber, r as errorMessage, s as isStockConstraintError, t as SectionTitle } from "./SectionTitle-BeD4QJZ-.mjs";
import { n as transitionOrder, t as fetchAvailableByProduct } from "./orderTransitions-Cvn7E_mZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/delivery-notes-CQjIhbwC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var noteSelect = "id, bl_number, status, created_at, delivered_at, driver_id, branch_manager_id, order_id, driver:profiles!delivery_notes_driver_id_fkey(full_name), manager:profiles!delivery_notes_branch_manager_id_fkey(full_name), creator:profiles!delivery_notes_created_by_fkey(full_name), orders(order_number, notes, branches(name), order_items(id, requested_qty, products(name, sku, unit)))";
function useDeliveryNotes() {
	return useQuery({
		queryKey: ["warehouse", "delivery-notes"],
		queryFn: async () => {
			const { data, error } = await supabase.from("delivery_notes").select(noteSelect).order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
}
var prepareSelect = "id, order_number, status, created_at, branches(name), creator:profiles!orders_created_by_fkey(full_name), purchase_requests(id, status), delivery_notes(id), order_items(id, product_id, requested_qty, products(name, sku, unit))";
/** Orders the warehouse is working on before a delivery note exists: approved, awaiting_purchase, preparing (+ ready_for_delivery without a note). */
function useOrdersToPrepare() {
	return useQuery({
		queryKey: ["warehouse", "orders-to-prepare"],
		queryFn: async () => {
			const { data, error } = await supabase.from("orders").select(prepareSelect).in("status", [
				"approved",
				"awaiting_purchase",
				"preparing",
				"ready_for_delivery"
			]).order("created_at", { ascending: true });
			if (error) throw error;
			return data.filter((o) => o.status !== "ready_for_delivery" || o.delivery_notes.length === 0);
		}
	});
}
/** An awaiting_purchase order can continue only when every (non-cancelled) purchase request is purchased. */
function purchaseDone(order) {
	const active = order.purchase_requests.filter((p) => p.status !== "cancelled");
	return active.length > 0 && active.every((p) => p.status === "purchased");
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
				"branch",
				"dashboard"
			]) qc.invalidateQueries({ queryKey: [key] });
		}
	});
}
/** approved | awaiting_purchase (purchase finished) -> preparing */
function useStartPreparing() {
	return useWarehouseMutation(async (order) => {
		if (order.status === "awaiting_purchase") {
			const { data, error } = await supabase.from("purchase_requests").select("id, status").eq("order_id", order.id);
			if (error) throw error;
			if (!purchaseDone({ purchase_requests: data })) throw new WarehouseError("PURCHASE_PENDING");
		}
		try {
			await transitionOrder(order.id, ["approved", "awaiting_purchase"], "preparing");
		} catch (error) {
			if (isStockConstraintError(error)) throw new WarehouseError("INSUFFICIENT_STOCK", await describeShortage(order));
			throw error;
		}
	});
}
/** Names the items that are short right now, e.g. "ورق (المطلوب 50، المتاح 20)". Never throws. */
async function describeShortage(order) {
	try {
		const available = await fetchAvailableByProduct();
		return order.order_items.filter((item) => Number(item.requested_qty) > (available.get(item.product_id) ?? 0)).map((item) => i18n_default.t("warehouse.errors.shortageItem", {
			name: item.products?.name ?? "—",
			requested: Number(item.requested_qty).toLocaleString(i18n_default.language),
			available: (available.get(item.product_id) ?? 0).toLocaleString(i18n_default.language),
			interpolation: { escapeValue: false }
		})).join(i18n_default.t("warehouse.errors.listSeparator"));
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
function useCreateDeliveryNote() {
	return useWarehouseMutation(async (order) => {
		const { count, error: countError } = await supabase.from("delivery_notes").select("id", {
			count: "exact",
			head: true
		}).eq("order_id", order.id);
		if (countError) throw countError;
		if (count && count > 0) throw new WarehouseError("DUPLICATE_BL");
		if (order.status === "preparing") await transitionOrder(order.id, ["preparing"], "ready_for_delivery");
		const { error } = await supabase.from("delivery_notes").insert({ order_id: order.id });
		if (error) throw error;
	});
}
var escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
/**
* Prints one delivery note (BL) from a hidden iframe, so the app layout (sidebar, header)
* is never part of the printout. Only neutral inherited colors are used.
*/
function printDeliveryNote(note, t) {
	const rows = (note.orders?.order_items ?? []).map((item, index) => `<tr><td>${index + 1}</td><td>${escapeHtml(item.products?.name ?? "—")}</td><td dir="ltr">${escapeHtml(item.products?.sku ?? "")}</td><td>${formatNumber(item.requested_qty)} ${escapeHtml(item.products?.unit ?? "")}</td></tr>`).join("");
	const label = (key) => escapeHtml(t(key));
	const html = `<!doctype html><html lang="${i18n_default.language}" dir="${i18n_default.dir()}"><head><meta charset="utf-8"><title>${escapeHtml(note.bl_number)}</title>
<style>
body{font-family:sans-serif;margin:24px}
h1{font-size:22px;margin:0 0 4px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin:16px 0;font-size:14px}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{border:1px solid currentColor;padding:6px 8px;text-align:start}
.sign{display:flex;justify-content:space-between;margin-top:56px;font-size:14px}
.sign div{width:30%;border-top:1px solid currentColor;padding-top:6px;text-align:center}
</style></head><body>
<h1>${label("warehouse.delivery.print.title")} <span dir="ltr">${escapeHtml(note.bl_number)}</span></h1>
<div class="meta">
<div>${label("warehouse.delivery.order")}: <span dir="ltr">${escapeHtml(note.orders?.order_number ?? "—")}</span></div>
<div>${label("warehouse.delivery.branch")}: ${escapeHtml(note.orders?.branches?.name ?? "—")}</div>
<div>${label("warehouse.delivery.createdAt")}: ${formatDateTime(note.created_at)}</div>
<div>${label("warehouse.delivery.status")}: ${escapeHtml(t(`status.${note.status}`))}</div>
<div>${label("warehouse.delivery.branchManager")}: ${escapeHtml(note.manager?.full_name || "—")}</div>
<div>${label("warehouse.delivery.driver")}: ${escapeHtml(note.driver?.full_name || "—")}</div>
</div>
<table><thead><tr><th>#</th><th>${label("warehouse.orders.product")}</th><th>SKU</th><th>${label("warehouse.delivery.qty")}</th></tr></thead><tbody>${rows}</tbody></table>
<div class="sign"><div>${label("warehouse.delivery.print.warehouse")}</div><div>${label("warehouse.delivery.print.driver")}</div><div>${label("warehouse.delivery.print.receiver")}</div></div>
</body></html>`;
	const frame = document.createElement("iframe");
	frame.setAttribute("aria-hidden", "true");
	frame.className = "invisible fixed size-0 border-0";
	frame.srcdoc = html;
	frame.onload = () => {
		frame.contentWindow?.focus();
		frame.contentWindow?.print();
		setTimeout(() => frame.remove(), 6e4);
	};
	document.body.appendChild(frame);
}
var flow = [
	"pending",
	"approved",
	"assigned",
	"in_transit",
	"delivered"
];
/** Delivery note details: items, current status tracking and a print button. */
function DeliveryNoteDialog({ note, onClose }) {
	const { t } = useTranslation();
	const failed = note.status === "failed";
	const currentIndex = failed ? 0 : flow.indexOf(note.status);
	const steps = failed ? ["pending", "failed"] : [...flow];
	const dateFor = (status) => status === "pending" ? formatDateTime(note.created_at) : status === "delivered" && note.delivered_at ? formatDateTime(note.delivered_at) : "—";
	const events = steps.map((status, index) => ({
		status,
		date: dateFor(status),
		completed: failed ? true : index <= currentIndex
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir: "rtl",
			className: "max-h-[90vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						dir: "ltr",
						children: note.bl_number
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: note.status })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("warehouse.delivery.forOrder", {
					number: note.orders?.order_number ?? "—",
					branch: note.orders?.branches?.name ?? "—"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-start",
					children: t("warehouse.orders.product")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-start",
					children: t("warehouse.delivery.qty")
				})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (note.orders?.order_items ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.products?.name ?? "—" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
					formatNumber(item.requested_qty),
					" ",
					item.products?.unit
				] })] }, item.id)) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid gap-2 text-sm sm:grid-cols-2",
					children: [
						[t("warehouse.delivery.createdBy"), note.creator?.full_name],
						[t("warehouse.delivery.branchManager"), note.manager?.full_name],
						[t("warehouse.delivery.driver"), note.driver?.full_name]
					].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
							className: "text-muted-foreground",
							children: [label, ":"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium",
							children: value || "—"
						})]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("warehouse.delivery.tracking")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderTimeline, { events })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onClose,
						children: t("common.close")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "gap-2",
						onClick: () => printDeliveryNote(note, t),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}),
							" ",
							t("warehouse.delivery.print.button")
						]
					})]
				})
			]
		})
	});
}
/** Orders that still need preparation / a delivery note. Start preparing, then create the BL. */
function PrepareOrdersSection({ orders }) {
	const { t } = useTranslation();
	const start = useStartPreparing();
	const create = useCreateDeliveryNote();
	const [target, setTarget] = (0, import_react.useState)(null);
	const onError = (error) => toast.error(errorMessage(error, t));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "space-y-3 pt-6",
		children: orders.map((order) => {
			const waitingPurchase = order.status === "awaiting_purchase" && !purchaseDone(order);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-md border p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/orders/$id",
								params: { id: order.id },
								className: "font-semibold text-primary hover:underline",
								dir: "ltr",
								children: order.order_number
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								order.branches?.name ?? "—",
								" · ",
								formatDate(order.created_at),
								" ·",
								" ",
								t("warehouse.delivery.itemsCount", { count: order.order_items.length })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: t("warehouse.orders.createdBy", { name: order.creator?.full_name || "—" })
						}),
						order.status === "ready_for_delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("warehouse.delivery.noteMissing")
						}),
						waitingPurchase && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("warehouse.delivery.waitingPurchase")
						})
					]
				}), order.status === "preparing" || order.status === "ready_for_delivery" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "gap-2",
					disabled: create.isPending,
					onClick: () => setTarget(order),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlusCorner, {}),
						" ",
						t("warehouse.delivery.create")
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "gap-2",
					variant: "outline",
					disabled: waitingPurchase || start.isPending,
					onClick: () => start.mutate(order, {
						onSuccess: () => toast.success(t("warehouse.delivery.preparing")),
						onError
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, {}),
						" ",
						t("warehouse.delivery.startPreparing")
					]
				})]
			}, order.id);
		})
	}), target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		open: true,
		onOpenChange: (open) => !open && setTarget(null),
		title: t("warehouse.delivery.createTitle", { number: target.order_number }),
		description: t("warehouse.delivery.createHint"),
		busy: create.isPending,
		onSubmit: () => create.mutate(target, {
			onSuccess: () => {
				toast.success(t("warehouse.delivery.created"));
				setTarget(null);
			},
			onError
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1 text-sm",
			children: target.order_items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex justify-between rounded-md bg-muted px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.products?.name ?? "—" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-medium",
					children: [
						formatNumber(item.requested_qty),
						" ",
						item.products?.unit
					]
				})]
			}, item.id))
		})
	})] });
}
function DeliveryNotesPage() {
	const { t } = useTranslation();
	const notes = useDeliveryNotes();
	const toPrepare = useOrdersToPrepare();
	const [selected, setSelected] = (0, import_react.useState)(null);
	const title = t("nav.deliveryNotes");
	const subtitle = t("warehouse.delivery.subtitle");
	if (notes.isLoading || toPrepare.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (notes.isError || toPrepare.isError || !notes.data || !toPrepare.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: t("common.error"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: () => {
				notes.refetch();
				toPrepare.refetch();
			},
			children: t("common.retry")
		})
	})] });
	const columns = [
		{
			key: "bl",
			title: t("warehouse.delivery.blNumber"),
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				dir: "ltr",
				children: n.bl_number
			})
		},
		{
			key: "order",
			title: t("warehouse.delivery.order"),
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: n.orders?.order_number ?? "—"
			})
		},
		{
			key: "branch",
			title: t("warehouse.delivery.branch"),
			render: (n) => n.orders?.branches?.name ?? "—"
		},
		{
			key: "creator",
			title: t("warehouse.delivery.createdBy"),
			render: (n) => n.creator?.full_name || "—"
		},
		{
			key: "driver",
			title: t("warehouse.delivery.driver"),
			render: (n) => n.driver?.full_name || "—"
		},
		{
			key: "status",
			title: t("warehouse.delivery.status"),
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: n.status })
		},
		{
			key: "date",
			title: t("warehouse.delivery.createdAt"),
			render: (n) => formatDate(n.created_at)
		},
		{
			key: "actions",
			title: "",
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					title: t("warehouse.delivery.details"),
					onClick: () => setSelected(n),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					title: t("warehouse.delivery.print.button"),
					onClick: () => printDeliveryNote(n, t),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {})
				})]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title,
			subtitle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content space-y-6",
			children: [
				toPrepare.data.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: t("warehouse.delivery.toPrepare") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrepareOrdersSection, { orders: toPrepare.data })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: t("nav.deliveryNotes") }),
				notes.data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: t("warehouse.delivery.empty"),
					description: t("warehouse.delivery.emptyBody")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: notes.data,
					columns,
					rowKey: (n) => n.id,
					searchText: (n) => `${n.bl_number} ${n.orders?.order_number ?? ""} ${n.orders?.branches?.name ?? ""}`,
					filterValue: (n) => n.status,
					filters: [
						"pending",
						"approved",
						"assigned",
						"in_transit",
						"delivered",
						"failed"
					].map((s) => ({
						value: s,
						label: t(`status.${s}`)
					}))
				})
			]
		}),
		selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeliveryNoteDialog, {
			note: selected,
			onClose: () => setSelected(null)
		})
	] });
}
var SplitComponent = DeliveryNotesPage;
//#endregion
export { SplitComponent as component };
