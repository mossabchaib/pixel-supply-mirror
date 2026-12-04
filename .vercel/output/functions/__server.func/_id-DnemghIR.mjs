import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./_ssr/button-yw3cVVff.mjs";
import { C as useParams, S as useNavigate, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./_ssr/useViewer-4EHeFk9Z.mjs";
import { G as FileQuestionMark, H as Hash, L as Layers, P as LoaderCircle, Q as ClipboardList, S as Pencil, U as GitBranch, V as History, W as FileText, Z as Clock3, _ as Route, a as UserRound, d as ShoppingCart, dt as CalendarDays, ft as Building2, gt as ArrowUpRight, ht as Ban, k as MessageSquareText, l as Trash2, p as Send, rt as CircleAlert, s as Truck, vt as ArrowRight, w as Package } from "./_libs/lucide-react.mjs";
import { t as useTranslation } from "./_libs/react-i18next.mjs";
import { t as FormModal } from "./_ssr/FormModal-CJ4n7KYM.mjs";
import { t as Label } from "./_ssr/label-69o3PQim.mjs";
import { t as toast } from "./_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./_ssr/LoadingSkeleton-BBMTdiUQ.mjs";
import { t as ConfirmDialog } from "./_ssr/ConfirmDialog-CuSJNuuZ.mjs";
import { t as StatusBadge } from "./_ssr/StatusBadge-lzsoBcqg.mjs";
import { i as formatQty, n as formatDate, r as formatDateTime, t as QueryErrorState } from "./_ssr/format-DD21hmOe.mjs";
import { i as orderFlow, r as isOffFlow, t as allOrderStatuses } from "./_ssr/orderStatus-_62dcorr.mjs";
import { t as Textarea } from "./_ssr/textarea-BQLdszMX.mjs";
import { a as useActiveProducts, c as useDeleteOrder, d as useOrderHistory, f as useOrderItems, g as validateDraftItems, h as useUpdateOrderStatus, i as toItemInputs, l as useOrder, m as useUpdateDraftOrder, n as errorText, p as useOrderPurchaseRequests, r as newDraftItem, t as OrderItemsEditor, u as useOrderDeliveryNotes } from "./_ssr/errors-CUojEUZf.mjs";
import { t as OrderTimeline } from "./_ssr/OrderTimeline-Bjz6p-1E.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-DnemghIR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Edit the notes and items of a draft order. Mount it only while open. */
function EditOrderDialog({ order, items, onClose }) {
	const { t } = useTranslation();
	const products = useActiveProducts();
	const update = useUpdateDraftOrder();
	const [notes, setNotes] = (0, import_react.useState)(order.notes ?? "");
	const [rows, setRows] = (0, import_react.useState)(() => items.map((item) => newDraftItem(item.product_id, String(item.requested_qty))));
	const [error, setError] = (0, import_react.useState)(null);
	const options = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const item of items) if (item.product) map.set(item.product_id, {
			id: item.product_id,
			...item.product
		});
		for (const product of products.data ?? []) map.set(product.id, product);
		return [...map.values()];
	}, [items, products.data]);
	const submit = async () => {
		const message = validateDraftItems(rows, t);
		setError(message);
		if (message) return;
		try {
			await update.mutateAsync({
				id: order.id,
				notes: notes.trim() || null,
				items: toItemInputs(rows)
			});
			toast.success(t("orders.toast.updated"));
			onClose();
		} catch (e) {
			toast.error(errorText(t, e, t("orders.toast.updateFailed")));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		title: t("orders.edit.title"),
		description: t("orders.edit.description"),
		onSubmit: submit,
		busy: update.isPending,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			dir: "rtl",
			className: "max-h-[70vh] space-y-6 overflow-y-auto px-1 pb-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-semibold",
							children: t("orders.edit.notesTitle")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("orders.edit.notesHint")
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "edit-order-notes",
							className: "sr-only",
							children: t("orders.fields.notes")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "edit-order-notes",
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: t("orders.edit.notesPlaceholder"),
							className: "min-h-24 resize-y border-0 bg-transparent shadow-none focus-visible:ring-0"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-semibold",
							children: t("orders.edit.itemsTitle")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("orders.edit.itemsHint")
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border bg-card p-3 sm:p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderItemsEditor, {
							items: rows,
							onChange: setRows,
							products: options,
							error
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl bg-muted/50 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-4 w-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-5 text-muted-foreground",
						children: t("orders.edit.footerNote")
					})]
				})
			]
		})
	});
}
var isOwnerOrAdmin = (ctx) => ctx.viewer.role === "admin" || ctx.order.created_by === ctx.viewer.userId;
var sendAction = {
	id: "send",
	labelKey: "orders.actions.send",
	icon: Send,
	needsItems: true,
	isAvailable: isOwnerOrAdmin,
	run: async (ctx) => {
		if (ctx.items.length === 0) throw new Error("orders.noItems");
		await ctx.updateStatus("sent", ctx.t("orders.toast.sent"));
	}
};
var EditDialog = ({ ctx, onClose }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditOrderDialog, {
	order: ctx.order,
	items: ctx.items,
	onClose
});
var editAction = {
	id: "edit",
	labelKey: "orders.actions.edit",
	icon: Pencil,
	variant: "outline",
	needsItems: true,
	isAvailable: isOwnerOrAdmin,
	Dialog: EditDialog
};
var cancelAction = {
	id: "cancel",
	labelKey: "orders.actions.cancel",
	icon: Ban,
	variant: "outline",
	isAvailable: isOwnerOrAdmin,
	confirm: {
		titleKey: "orders.confirm.cancelTitle",
		descriptionKey: "orders.confirm.cancelBody"
	},
	run: (ctx) => ctx.updateStatus("cancelled", ctx.t("orders.toast.cancelled"))
};
var officeActions = {
	draft: [
		sendAction,
		editAction,
		cancelAction,
		{
			id: "delete",
			labelKey: "orders.actions.delete",
			icon: Trash2,
			variant: "destructive",
			isAvailable: isOwnerOrAdmin,
			confirm: {
				titleKey: "orders.confirm.deleteTitle",
				descriptionKey: "orders.confirm.deleteBody"
			},
			run: (ctx) => ctx.deleteOrder()
		}
	],
	sent: [cancelAction]
};
var orderActionMap = {
	admin: officeActions,
	office_employee: officeActions
};
function OrderActions({ order }) {
	const { t } = useTranslation();
	const viewer = useViewer();
	const navigate = useNavigate();
	const itemsQuery = useOrderItems(order.id);
	const updateStatus = useUpdateOrderStatus();
	const deleteOrder = useDeleteOrder();
	const [confirming, setConfirming] = (0, import_react.useState)(null);
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [runningId, setRunningId] = (0, import_react.useState)(null);
	const ctx = {
		order,
		items: itemsQuery.data ?? [],
		viewer,
		t,
		updateStatus: async (to, successMessage) => {
			await updateStatus.mutateAsync({
				id: order.id,
				status: to,
				from: order.status
			});
			toast.success(successMessage);
		},
		deleteOrder: async () => {
			await deleteOrder.mutateAsync(order.id);
			toast.success(t("orders.toast.deleted"));
			await navigate({ to: "/office/orders" });
		}
	};
	const actions = (orderActionMap[viewer.role]?.[order.status] ?? []).filter((a) => a.isAvailable?.(ctx) ?? true);
	if (actions.length === 0) return null;
	const execute = async (action) => {
		if (!action.run) return;
		setRunningId(action.id);
		try {
			await action.run(ctx);
		} catch (e) {
			toast.error(errorText(t, e, t("orders.toast.actionFailed")));
		} finally {
			setRunningId(null);
			setConfirming(null);
		}
	};
	const onClick = (action) => {
		if (action.Dialog) setDialog(action);
		else if (action.confirm) setConfirming(action);
		else execute(action);
	};
	const DialogComponent = dialog?.Dialog;
	const primaryActions = actions.filter((action) => action.id === "send");
	const secondaryActions = actions.filter((action) => action.id !== "send");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [primaryActions.map((action) => {
				const Icon = action.icon;
				const disabled = runningId !== null || action.needsItems === true && !itemsQuery.isSuccess;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled,
					onClick: () => onClick(action),
					className: "h-10 gap-2 rounded-xl px-4 shadow-sm",
					children: [runningId === action.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), t(action.labelKey)]
				}, action.id);
			}), secondaryActions.map((action) => {
				const Icon = action.icon;
				const isDelete = action.id === "delete";
				const disabled = runningId !== null || action.needsItems === true && !itemsQuery.isSuccess;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: action.variant ?? "outline",
					disabled,
					onClick: () => onClick(action),
					className: `h-10 gap-2 rounded-xl px-3 ${isDelete ? "border-destructive/20" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-4 w-4 ${isDelete ? "text-destructive" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: t(action.labelKey)
					})]
				}, action.id);
			})]
		}),
		confirming?.confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: true,
			onOpenChange: (open) => !open && setConfirming(null),
			title: t(confirming.confirm.titleKey),
			description: t(confirming.confirm.descriptionKey),
			busy: runningId !== null,
			onConfirm: () => void execute(confirming)
		}),
		DialogComponent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogComponent, {
			ctx,
			onClose: () => setDialog(null)
		})
	] });
}
var isOrderStatus = (value) => typeof value === "string" && allOrderStatuses.includes(value);
/** Parses the status change stored in activity_log.details ({ old, new }). */
function parseStatusChange(details) {
	const d = typeof details === "object" && details !== null ? details : {};
	return {
		from: isOrderStatus(d["old"]) ? d["old"] : null,
		to: isOrderStatus(d["new"]) ? d["new"] : null
	};
}
/** Admin-only history of status changes (activity_log). */
function OrderHistoryTable({ rows }) {
	const { t } = useTranslation();
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border border-dashed bg-muted/20 px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t("orders.history.empty") })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("orders.history.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("orders.history.subtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground",
					children: rows.length
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[600px] text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b bg-muted/30 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.history.date")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.history.from")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.history.to")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.history.by")
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border/70",
						children: rows.map((row) => {
							const { from, to } = parseStatusChange(row.details);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "transition-colors hover:bg-muted/30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-4 w-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-foreground",
												children: formatDateTime(row.created_at)
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: from ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: from }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "—"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2",
											children: to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: to }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "—"
											})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-4 w-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium",
												children: row.actor?.full_name || "—"
											})]
										})
									})
								]
							}, row.id);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-t bg-muted/20 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: t("orders.history.footer")
				})]
			})
		]
	});
}
/** Read-only items table: product, SKU, unit, requested and available quantities. */
function OrderItemsTable({ items }) {
	const { t } = useTranslation();
	if (items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border border-dashed bg-muted/20 px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t("orders.items.empty") })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("orders.items.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("orders.items.subtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground",
					children: items.length
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden overflow-x-auto sm:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b bg-muted/30 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.fields.product")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.fields.sku")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.fields.unit")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.fields.requestedQty")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-3 text-start font-medium",
								children: t("orders.fields.availableQty")
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border/70",
						children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "transition-colors hover:bg-muted/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: item.product?.name ?? "—"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									dir: "ltr",
									className: "px-5 py-4 text-start",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground",
										children: item.product?.sku ?? "—"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-4 text-muted-foreground",
									children: item.product?.unit ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold tabular-nums",
										children: formatQty(item.requested_qty)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold tabular-nums",
										children: formatQty(item.available_qty)
									})
								})
							]
						}, item.id))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border/70 sm:hidden",
				children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: item.product?.name ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-mono text-xs text-muted-foreground",
											children: item.product?.sku ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: item.product?.unit ?? "—"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-lg bg-muted px-2 py-1 text-xs font-medium tabular-nums text-muted-foreground",
								children: ["#", index + 1]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-muted/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3.5 w-3.5" }), t("orders.fields.requestedQty")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-semibold tabular-nums",
								children: formatQty(item.requested_qty)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-muted/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "h-3.5 w-3.5" }), t("orders.fields.availableQty")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-semibold tabular-nums",
								children: formatQty(item.available_qty)
							})]
						})]
					})]
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-t bg-muted/20 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: t("orders.items.footer")
				})]
			})
		]
	});
}
var purchaseReaders = [
	"admin",
	"warehouse_manager",
	"purchasing_officer"
];
var deliveryReaders = [
	"admin",
	"warehouse_manager",
	"office_employee",
	"branch_manager"
];
var purchaseLinkRoles = ["admin", "purchasing_officer"];
/** Read-only purchase requests and delivery notes linked to an order (only what RLS returns). */
function OrderRelatedInfo({ orderId, role }) {
	const { t } = useTranslation();
	const showPurchases = purchaseReaders.includes(role);
	const showDeliveries = deliveryReaders.includes(role);
	const purchases = useOrderPurchaseRequests(orderId, showPurchases);
	const deliveries = useOrderDeliveryNotes(orderId, showDeliveries);
	if (!showPurchases && !showDeliveries) return null;
	const none = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-4 py-7 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mb-2 h-6 w-6 text-muted-foreground/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: t("orders.related.none")
		})]
	});
	const failed = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-destructive",
			children: t("orders.related.loadFailed")
		})
	});
	const loading = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 animate-pulse",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 rounded-xl bg-muted/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 rounded-xl bg-muted/60" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5 lg:grid-cols-2",
		children: [showPurchases && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: t("orders.related.purchases")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("orders.related.purchaseSubtitle")
					})] })]
				}), !purchases.isLoading && !purchases.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground",
					children: (purchases.data ?? []).length
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 p-4",
				children: purchases.isError ? failed : purchases.isLoading ? loading : (purchases.data ?? []).length === 0 ? none : (purchases.data ?? []).map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5 transition-colors hover:border-primary/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-1",
							children: [purchaseLinkRoles.includes(role) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/purchasing/requests/$id",
								params: { id: request.id },
								className: "inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
								children: [t("orders.related.purchaseRequest"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold",
								children: t("orders.related.purchaseRequest")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), formatDate(request.created_at)]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status })
					})]
				}, request.id))
			})]
		}), showDeliveries && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: t("orders.related.deliveries")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("orders.related.deliverySubtitle")
					})] })]
				}), !deliveries.isLoading && !deliveries.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground",
					children: (deliveries.data ?? []).length
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 p-4",
				children: deliveries.isError ? failed : deliveries.isLoading ? loading : (deliveries.data ?? []).length === 0 ? none : (deliveries.data ?? []).map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5 transition-colors hover:border-primary/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "ltr",
								className: "text-sm font-semibold text-start",
								children: note.bl_number
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), formatDate(note.created_at)]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: note.status })
					})]
				}, note.id))
			})]
		})]
	});
}
/**
* Builds the timeline events for an order.
* `reached` (optional, admin-only data from activity_log) lets a cancelled order show the steps it really went through.
*/
function buildOrderTimeline(order, reached) {
	const created = formatDate(order.created_at);
	const step = (status, index, completed) => ({
		status,
		date: index === 0 ? created : "",
		completed
	});
	const flowIndex = orderFlow.indexOf(order.status);
	if (!isOffFlow(order.status)) return orderFlow.map((status, index) => step(status, index, index <= flowIndex));
	if (order.status === "awaiting_purchase") {
		const before = orderFlow.slice(0, 3).map((status, index) => step(status, index, true));
		const after = orderFlow.slice(4).map((status) => step(status, 1, false));
		return [
			...before,
			{
				status: "awaiting_purchase",
				date: "",
				completed: true
			},
			...after
		];
	}
	if (order.status === "rejected") return [...orderFlow.slice(0, 3).map((status, index) => step(status, index, true)), {
		status: "rejected",
		date: "",
		completed: true
	}];
	const seen = /* @__PURE__ */ new Set(["draft", ...reached ?? []]);
	return [...orderFlow.filter((status) => seen.has(status)).map((status, index) => step(status, index, true)), {
		status: "cancelled",
		date: "",
		completed: true
	}];
}
/** Order timeline; shows the off-flow state (rejected / cancelled / awaiting purchase) clearly with its badge. */
function OrderStatusTimeline({ order, reached }) {
	const { t } = useTranslation();
	const notes = {
		rejected: t("orders.timeline.rejected"),
		cancelled: t("orders.timeline.cancelled"),
		awaiting_purchase: t("orders.timeline.awaitingPurchase")
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("orders.timeline.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("orders.timeline.subtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status })]
			}),
			isOffFlow(order.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-4 mt-4 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold",
							children: t("orders.timeline.statusNotice")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-5 text-muted-foreground",
						children: notes[order.status]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderTimeline, { events: buildOrderTimeline(order, reached) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-t bg-muted/20 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: t("orders.timeline.footer")
				})]
			})
		]
	});
}
/** Read-only summary of an order. Reusable by every role. */
function OrderSummaryCard({ order }) {
	const { t } = useTranslation();
	const fields = [
		{
			label: t("orders.fields.branch"),
			value: order.branch?.name ?? "—",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" })
		},
		{
			label: t("orders.fields.creator"),
			value: order.creator?.full_name || "—",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-4 w-4" })
		},
		{
			label: t("orders.fields.createdAt"),
			value: formatDateTime(order.created_at),
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4" })
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b bg-muted/20 px-5 py-5 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-muted-foreground",
						children: t("orders.fields.orderNumber")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "ltr",
						className: "mt-1 text-lg font-bold tracking-tight text-start",
						children: order.order_number
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: t("orders.fields.status")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3",
				children: fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-start gap-3 bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
						children: field.icon
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs font-medium text-muted-foreground",
							children: field.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "break-words text-sm font-semibold",
							children: field.value
						})]
					})]
				}, field.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t p-5 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-muted-foreground",
							children: t("orders.fields.notes")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap break-words text-sm leading-6",
							children: order.notes || "—"
						})]
					})]
				})
			})
		]
	});
}
function OrderDetailsPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const { id } = useParams({ strict: false });
	const order = useOrder(id);
	const items = useOrderItems(id);
	const isAdmin = viewer.role === "admin";
	const history = useOrderHistory(id, isAdmin && !!order.data);
	const title = t("nav.orderDetails");
	if (order.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (order.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryErrorState, { onRetry: () => void order.refetch() })
	})] });
	if (!order.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: FileQuestionMark,
			title: t("orders.details.notFound"),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "gap-2 rounded-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/dashboard",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" }), t("nav.dashboard")]
				})
			})
		})
	})] });
	const data = order.data;
	const reached = (history.data ?? []).flatMap((row) => {
		const { from, to } = parseStatusChange(row.details);
		return [from, to].filter((s) => s !== null);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-7 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `${title} ${data.order_number}`,
				subtitle: t("orders.details.subtitle"),
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderActions, { order: data })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: t("orders.details.overviewTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("orders.details.overviewSubtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border bg-card p-1 shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderSummaryCard, { order: data })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0 space-y-4 xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: t("orders.details.itemsTitle")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("orders.details.itemsSubtitle")
							})] })]
						})
					}), items.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : items.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryErrorState, { onRetry: () => void items.refetch() }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderItemsTable, { items: items.data ?? [] })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: t("orders.timeline.title")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("orders.details.timelineSubtitle")
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border bg-card p-5 shadow-sm sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderStatusTimeline, {
							order: data,
							reached
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: t("orders.details.relatedTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("orders.details.relatedSubtitle")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderRelatedInfo, {
					orderId: data.id,
					role: viewer.role
				})]
			}),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: t("orders.details.historyTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("orders.details.historySubtitle")
					})] })]
				}), history.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : history.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryErrorState, { onRetry: () => void history.refetch() }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderHistoryTable, { rows: history.data ?? [] })
				})]
			})
		]
	});
}
var SplitComponent = OrderDetailsPage;
//#endregion
export { SplitComponent as component };
