import { i as __toESM } from "./_runtime.mjs";
import { t as supabase } from "./_ssr/client-CYrU9eYM.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./_ssr/button-yw3cVVff.mjs";
import { t as Input } from "./_ssr/input-CZ3u9afb.mjs";
import { b as getRouteApi, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./_ssr/useViewer-4EHeFk9Z.mjs";
import { O as PackageCheck, Q as ClipboardList, W as FileText, dt as CalendarDays, ft as Building2, g as Save, h as SearchX, lt as CheckCheck, rt as CircleAlert, tt as CircleX, vt as ArrowRight, w as Package } from "./_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogFooter, n as DialogContent, r as DialogDescription, t as Dialog } from "./_ssr/dialog-86svA3Hw.mjs";
import { t as useTranslation } from "./_libs/react-i18next.mjs";
import { a as useQueryClient, t as useMutation } from "./_libs/tanstack__react-query.mjs";
import { t as toast } from "./_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./_ssr/LoadingSkeleton-BBMTdiUQ.mjs";
import { t as ConfirmDialog } from "./_ssr/ConfirmDialog-CuSJNuuZ.mjs";
import { t as StatusBadge } from "./_ssr/StatusBadge-lzsoBcqg.mjs";
import { t as Card } from "./_ssr/card-Cgqt6B_E.mjs";
import { a as useCentralStock, i as purchasingKeys, n as formatMoney, o as usePurchaseRequest, r as formatNumber, t as formatDate } from "./_ssr/format-C9Tq2R2K.mjs";
import { a as TableHead, i as TableFooter, n as TableBody, o as TableHeader, r as TableCell, s as TableRow, t as Table } from "./_ssr/table-Csgulawm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-VW9l3R0I.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PurchasingError = class extends Error {
	code;
	constructor(code) {
		super(code);
		this.code = code;
		this.name = "PurchasingError";
	}
};
function purchasingErrorMessage(error, t) {
	if (error instanceof PurchasingError) {
		if (error.code === "status_changed") return t("purchasing.errors.statusChanged");
		return t("purchasing.errors.denied");
	}
	return t("purchasing.errors.generic");
}
/** Time given to the stock trigger before the stock quantities are fetched again. */
var STOCK_REFETCH_DELAY_MS = 1e3;
async function currentStatus(requestId) {
	const { data, error } = await supabase.from("purchase_requests").select("status").eq("id", requestId).maybeSingle();
	if (error) throw error;
	if (!data) throw new PurchasingError("denied");
	return data.status;
}
async function assertOpen(requestId) {
	const status = await currentStatus(requestId);
	if (status !== "pending" && status !== "in_progress") throw new PurchasingError("status_changed");
	return status;
}
async function saveItems(lines) {
	const results = await Promise.all(lines.map((line) => supabase.from("purchase_request_items").update({
		purchased_qty: line.purchased_qty,
		unit_price: line.unit_price
	}).eq("id", line.id).select("id")));
	for (const result of results) {
		if (result.error) throw result.error;
		if (!result.data?.length) throw new PurchasingError("denied");
	}
}
/** Conditional status change: only applies when the request is currently in one of the `from` statuses. */
async function setStatus(requestId, to, from) {
	const { data, error } = await supabase.from("purchase_requests").update({ status: to }).eq("id", requestId).in("status", [...from]).select("id");
	if (error) throw error;
	if (!data?.length) throw new PurchasingError("status_changed");
}
/** Saves the quantities/prices typed so far and moves the request to "in progress". */
function useSavePurchaseProgress(requestId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (lines) => {
			const status = await assertOpen(requestId);
			await saveItems(lines);
			if (status === "pending") await setStatus(requestId, "in_progress", ["pending"]);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: purchasingKeys.all })
	});
}
/**
* Completes the purchase: saves the items, then sets the request to "purchased" (from "in_progress").
* The database trigger adds the purchased quantities to the central stock, so the client never writes stock.
* If the status change fails after the items were saved, the error is shown and nothing else is touched.
*/
function useCompletePurchase(requestId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (lines) => {
			const status = await assertOpen(requestId);
			await saveItems(lines);
			if (status === "pending") await setStatus(requestId, "in_progress", ["pending"]);
			await setStatus(requestId, "purchased", ["in_progress"]);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: purchasingKeys.all });
			qc.invalidateQueries({ queryKey: ["warehouse"] });
			window.setTimeout(() => {
				qc.invalidateQueries({ queryKey: purchasingKeys.centralStockAll });
				qc.invalidateQueries({ queryKey: ["warehouse"] });
			}, STOCK_REFETCH_DELAY_MS);
		}
	});
}
/** Cancels a request that is still open (pending / in progress). */
function useCancelPurchase(requestId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async () => {
			await assertOpen(requestId);
			await setStatus(requestId, "cancelled", ["pending", "in_progress"]);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: purchasingKeys.all })
	});
}
var DIGITS = {
	"٠": "0",
	"١": "1",
	"٢": "2",
	"٣": "3",
	"٤": "4",
	"٥": "5",
	"٦": "6",
	"٧": "7",
	"٨": "8",
	"٩": "9",
	"۰": "0",
	"۱": "1",
	"۲": "2",
	"۳": "3",
	"۴": "4",
	"۵": "5",
	"۶": "6",
	"۷": "7",
	"۸": "8",
	"۹": "9"
};
/**
* Cleans what the user typed so it is always something Number() understands: Arabic-Indic digits become
* 0-9, "," and "٫" become ".", and every other character (and any second ".") is dropped.
*/
function normalizeAmountInput(text) {
	const cleaned = Array.from(text, (char) => DIGITS[char] ?? (char === "," || char === "٫" ? "." : char)).join("").replace(/[^0-9.]/g, "");
	const firstDot = cleaned.indexOf(".");
	return firstDot === -1 ? cleaned : cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, "");
}
function parseAmount(text) {
	const cleaned = normalizeAmountInput(text).trim();
	if (cleaned === "") return {
		empty: true,
		invalid: false,
		value: null
	};
	const value = Number(cleaned);
	const invalid = !Number.isFinite(value) || value < 0;
	return {
		empty: false,
		invalid,
		value: invalid ? null : value
	};
}
/** Empty or invalid input counts as 0. */
var toAmount = (text) => parseAmount(text ?? "").value ?? 0;
var round2 = (value) => Math.round(value * 100) / 100;
/** line total = quantity x unit price, rounded to cents so the lines add up to the grand total shown. */
var lineTotal = (qty, price) => round2(qty * price);
function PurchaseItemsEditor({ request, stock, canEdit }) {
	const { t } = useTranslation();
	const items = request.purchase_request_items;
	const editable = canEdit && (request.status === "pending" || request.status === "in_progress");
	const [draft, setDraft] = (0, import_react.useState)(() => Object.fromEntries(items.map((item) => [item.id, {
		qty: item.purchased_qty > 0 ? String(item.purchased_qty) : "",
		price: item.unit_price !== null ? String(item.unit_price) : ""
	}])));
	const [errors, setErrors] = (0, import_react.useState)({});
	const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
	const save = useSavePurchaseProgress(request.id);
	const complete = useCompletePurchase(request.id);
	const busy = save.isPending || complete.isPending;
	const setField = (id, field, value) => {
		setDraft((current) => ({
			...current,
			[id]: {
				qty: "",
				price: "",
				...current[id],
				[field]: normalizeAmountInput(value)
			}
		}));
		setErrors((current) => ({
			...current,
			[id]: {
				...current[id],
				[field]: void 0
			}
		}));
	};
	/** Turns what was typed into lines to save; returns null (and shows field errors) when something is invalid. */
	const buildLines = (mode) => {
		const nextErrors = {};
		const lines = [];
		const invalidText = t("purchasing.errors.invalidNumber");
		const priceRequired = t("purchasing.errors.priceRequired");
		for (const item of items) {
			const qty = parseAmount(draft[item.id]?.qty ?? "");
			const price = parseAmount(draft[item.id]?.price ?? "");
			const rowErrors = {};
			if (qty.invalid) rowErrors.qty = invalidText;
			if (price.invalid) rowErrors.price = invalidText;
			if (mode === "complete" && !qty.invalid && (qty.value ?? 0) > 0 && price.value === null && !price.invalid) rowErrors.price = priceRequired;
			if (rowErrors.qty || rowErrors.price) nextErrors[item.id] = rowErrors;
			lines.push({
				id: item.id,
				product_id: item.product_id,
				purchased_qty: qty.value ?? 0,
				unit_price: price.value
			});
		}
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) {
			toast.error(t("purchasing.errors.fixFields"));
			return null;
		}
		if (mode === "complete" && !lines.some((line) => line.purchased_qty > 0)) {
			toast.error(t("purchasing.errors.noQuantity"));
			return null;
		}
		return lines;
	};
	const rows = items.map((item) => {
		const qty = editable ? toAmount(draft[item.id]?.qty) : item.purchased_qty;
		const price = editable ? toAmount(draft[item.id]?.price) : item.unit_price ?? 0;
		return {
			item,
			qty,
			price,
			total: lineTotal(qty, price)
		};
	});
	const grandTotal = round2(rows.reduce((sum, row) => sum + row.total, 0));
	const onSave = () => {
		const lines = buildLines("progress");
		if (!lines) return;
		save.mutate(lines, {
			onSuccess: () => toast.success(t("purchasing.saved")),
			onError: (error) => toast.error(purchasingErrorMessage(error, t))
		});
	};
	const onOpenConfirm = () => {
		if (buildLines("complete")) setConfirmOpen(true);
	};
	const onComplete = () => {
		const lines = buildLines("complete");
		if (!lines) return;
		complete.mutate(lines, {
			onSuccess: () => {
				setConfirmOpen(false);
				toast.success(t("purchasing.completed"));
			},
			onError: (error) => {
				setConfirmOpen(false);
				toast.error(purchasingErrorMessage(error, t));
			}
		});
	};
	const shortCount = rows.filter((row) => row.qty < row.item.required_qty).length;
	const confirmRows = rows.filter((row) => row.qty > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-muted-foreground",
						children: t("purchasing.items.count")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-2xl font-bold tabular-nums",
						children: items.length
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-muted-foreground",
						children: t("purchasing.items.grandTotal")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-2xl font-bold tabular-nums text-primary",
						children: formatMoney(grandTotal)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: t("purchasing.items.heading")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: editable ? t("purchasing.items.editHint") : t("purchasing.items.viewHint")
					})] }), editable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary",
						children: t("purchasing.items.editable")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							className: "bg-muted/40 hover:bg-muted/40",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[200px] px-5",
									children: t("purchasing.items.product")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[125px] text-center",
									children: t("purchasing.items.required")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[125px] text-center",
									children: t("purchasing.items.stock")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[155px] text-center",
									children: t("purchasing.items.purchased")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[155px] text-center",
									children: t("purchasing.items.unitPrice")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "min-w-[140px] px-5 text-end",
									children: t("purchasing.items.total")
								})
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map(({ item, qty, price, total }) => {
							const unit = item.products?.unit ?? "";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								className: "transition-colors hover:bg-muted/20",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate text-sm font-semibold",
													children: item.products?.name ?? "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-xs text-muted-foreground",
													children: item.products?.sku
												})]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex flex-col items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-semibold tabular-nums",
												children: formatNumber(item.required_qty)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: unit
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex flex-col items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium tabular-nums",
												children: stock ? formatNumber(stock.get(item.product_id) ?? 0) : "—"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: unit
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [editable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mx-auto max-w-[125px] space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											dir: "ltr",
											type: "text",
											inputMode: "decimal",
											autoComplete: "off",
											className: "h-10 rounded-xl text-center font-medium tabular-nums",
											"aria-label": t("purchasing.items.purchased"),
											placeholder: String(item.required_qty),
											value: draft[item.id]?.qty ?? "",
											onChange: (e) => setField(item.id, "qty", e.target.value)
										}), errors[item.id]?.qty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-center text-xs text-destructive",
											children: errors[item.id]?.qty
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold tabular-nums",
											children: formatNumber(item.purchased_qty)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ms-1 text-xs text-muted-foreground",
											children: unit
										})]
									}), qty > 0 && qty < item.required_qty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-center text-xs font-medium text-destructive",
										children: t("purchasing.items.short")
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: editable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mx-auto max-w-[125px] space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											dir: "ltr",
											type: "text",
											inputMode: "decimal",
											autoComplete: "off",
											className: "h-10 rounded-xl text-center font-medium tabular-nums",
											"aria-label": t("purchasing.items.unitPrice"),
											value: draft[item.id]?.price ?? "",
											onChange: (e) => setField(item.id, "price", e.target.value)
										}), errors[item.id]?.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-center text-xs text-destructive",
											children: errors[item.id]?.price
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-center text-sm font-medium tabular-nums",
										children: formatMoney(item.unit_price)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										className: "px-5 text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold tabular-nums",
											"data-testid": `line-total-${item.id}`,
											children: formatMoney(total)
										})
									})
								]
							}, item.id);
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							className: "bg-muted/40 hover:bg-muted/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 5,
								className: "px-5 py-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold",
									children: t("purchasing.items.grandTotal")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "px-5 text-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-bold tabular-nums text-primary",
									"data-testid": "grand-total",
									children: formatMoney(grandTotal)
								})
							})]
						}) })
					] })
				})]
			}),
			editable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col-reverse gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-5 text-muted-foreground",
					children: t("purchasing.actionsHint")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "h-10 flex-1 gap-2 rounded-xl sm:flex-none",
						disabled: busy,
						onClick: onSave,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), save.isPending ? t("common.saving") : t("purchasing.saveProgress")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "h-10 flex-1 gap-2 rounded-xl sm:flex-none",
						disabled: busy,
						onClick: onOpenConfirm,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-4" }), t("purchasing.complete")]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: confirmOpen,
				onOpenChange: (open) => !complete.isPending && setConfirmOpen(open),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dir: "rtl",
					className: "max-w-lg gap-0 overflow-hidden rounded-2xl p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b bg-muted/30 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "text-lg font-bold",
									children: t("purchasing.confirm.title")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
									className: "mt-2 leading-6",
									children: t("purchasing.confirm.body")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold",
										children: t("purchasing.confirm.listTitle")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-muted px-3 py-1 text-xs font-medium",
										children: confirmRows.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-52 space-y-2 overflow-y-auto",
									children: confirmRows.map(({ item, qty }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-4 rounded-xl border bg-card p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "min-w-0 truncate text-sm font-medium",
											children: item.products?.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "shrink-0 rounded-lg bg-primary/10 px-2.5 py-1.5 text-sm font-semibold tabular-nums text-primary",
											children: [
												"+",
												formatNumber(qty),
												" ",
												item.products?.unit
											]
										})]
									}, item.id))
								}),
								shortCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-destructive/20 bg-destructive/5 p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium leading-6 text-destructive",
										children: t("purchasing.confirm.short", { count: shortCount })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between rounded-xl bg-muted/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: t("purchasing.items.grandTotal")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-lg font-bold tabular-nums text-primary",
										children: formatMoney(grandTotal)
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "border-t bg-muted/20 p-4 sm:justify-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "rounded-xl",
								disabled: complete.isPending,
								onClick: () => setConfirmOpen(false),
								children: t("common.cancel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "rounded-xl",
								disabled: complete.isPending,
								onClick: onComplete,
								children: complete.isPending ? t("common.saving") : t("purchasing.confirm.action")
							})]
						})
					]
				})
			}),
			!editable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 rounded-xl border bg-muted/30 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: t("purchasing.readOnly")
				})]
			})
		]
	});
}
var route = getRouteApi("/_authenticated/purchasing/requests/$id");
function RequestDetailsPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const { id } = route.useParams();
	const { data: request, isLoading, isError, refetch } = usePurchaseRequest(id);
	const productIds = request?.purchase_request_items.map((item) => item.product_id) ?? [];
	const { data: stock } = useCentralStock(productIds);
	const cancel = useCancelPurchase(id);
	const [cancelOpen, setCancelOpen] = (0, import_react.useState)(false);
	const title = t("nav.purchaseDetails");
	const back = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "outline",
		className: "h-10 gap-2 rounded-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/purchasing/requests",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 ltr:rotate-180" }), t("purchasing.back")]
		})
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		actions: back
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: CircleAlert,
			title: t("common.error"),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => void refetch(),
				className: "rounded-xl",
				children: t("common.retry")
			})
		})
	})] });
	if (!request) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		actions: back
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: SearchX,
			title: t("purchasing.notFound"),
			description: t("purchasing.notFoundBody")
		})
	})] });
	const canEdit = viewer.role === "admin" || viewer.role === "purchasing_officer";
	const canCancel = canEdit && (request.status === "pending" || request.status === "in_progress");
	const order = request.orders;
	const onCancel = () => cancel.mutate(void 0, {
		onSuccess: () => {
			setCancelOpen(false);
			toast.success(t("purchasing.cancelled"));
		},
		onError: (error) => {
			setCancelOpen(false);
			toast.error(purchasingErrorMessage(error, t));
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: `${title} ${order?.order_number ?? ""}`.trim(),
			subtitle: t("purchasing.detailsSubtitle"),
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "h-10 gap-2 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive",
					onClick: () => setCancelOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4" }), t("purchasing.cancel")]
				}), back]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: t("purchasing.detailsTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("purchasing.detailsHint")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "overflow-hidden rounded-2xl border bg-card shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								label: t("purchasing.info.status"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								label: t("purchasing.info.order"),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-4" }),
								children: order ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/orders/$id",
									params: { id: order.id },
									className: "font-semibold text-primary hover:underline",
									children: order.order_number
								}) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								label: t("purchasing.info.orderStatus"),
								children: order ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: order.status }) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								label: t("purchasing.info.branch"),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4" }),
								children: order?.branches?.name ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
								label: t("purchasing.info.created"),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4" }),
								children: formatDate(request.created_at)
							})
						]
					}), (request.notes || order?.notes) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t p-4 sm:p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-muted-foreground",
									children: t("purchasing.info.notes")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-wrap break-words text-sm leading-6",
									children: request.notes || order?.notes
								})]
							})]
						})
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: t("purchasing.itemsTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("purchasing.itemsHint")
					})] })]
				}), request.purchase_request_items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t("purchasing.noItems") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseItemsEditor, {
					request,
					stock,
					canEdit
				}, request.id)]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: cancelOpen,
			onOpenChange: setCancelOpen,
			busy: cancel.isPending,
			title: t("purchasing.cancelConfirm.title"),
			description: t("purchasing.cancelConfirm.body"),
			onConfirm: onCancel
		})
	] });
}
function Info({ label, children, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-2 bg-card p-4 sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-xs font-medium text-muted-foreground",
			children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "break-words text-sm font-semibold",
			children
		})]
	});
}
var SplitComponent = RequestDetailsPage;
//#endregion
export { SplitComponent as component };
