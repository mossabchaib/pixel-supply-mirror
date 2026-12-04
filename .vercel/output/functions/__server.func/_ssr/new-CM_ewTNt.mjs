import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { g as Save, p as Send } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as QueryErrorState } from "./format-DD21hmOe.mjs";
import { t as Textarea } from "./textarea-BQLdszMX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-IlwsC7mc.mjs";
import { a as useActiveProducts, g as validateDraftItems, i as toItemInputs, n as errorText, o as useBranches, r as newDraftItem, s as useCreateOrder, t as OrderItemsEditor } from "./errors-CUojEUZf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/new-CM_ewTNt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NewOrderPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const navigate = useNavigate();
	const branches = useBranches();
	const products = useActiveProducts();
	const create = useCreateOrder();
	const [branchId, setBranchId] = (0, import_react.useState)(viewer.profile.branch_id ?? "");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [items, setItems] = (0, import_react.useState)(() => [newDraftItem()]);
	const [branchError, setBranchError] = (0, import_react.useState)(null);
	const [itemsError, setItemsError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (branches.data && branchId && !branches.data.some((b) => b.id === branchId)) setBranchId("");
	}, [branches.data, branchId]);
	if (branches.isLoading || products.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	const title = t("nav.newOrder");
	if (branches.isError || products.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryErrorState, { onRetry: () => {
			branches.refetch();
			products.refetch();
		} })
	})] });
	const submit = async (send) => {
		const branchMessage = branchId ? null : t("office.newOrder.errors.noBranch");
		const itemsMessage = validateDraftItems(items, t);
		setBranchError(branchMessage);
		setItemsError(itemsMessage);
		if (branchMessage || itemsMessage) return;
		try {
			const result = await create.mutateAsync({
				branch_id: branchId,
				notes: notes.trim() || null,
				items: toItemInputs(items),
				send
			});
			if (result.sendFailed) toast.warning(t("office.newOrder.toast.savedNotSent"));
			else if (result.sent) toast.success(t("office.newOrder.toast.sent"));
			else toast.success(t("office.newOrder.toast.savedDraft"));
			await navigate({
				to: "/orders/$id",
				params: { id: result.order.id }
			});
		} catch (e) {
			toast.error(errorText(t, e, t("office.newOrder.toast.createFailed")));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle: t("office.newOrder.subtitle")
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-content space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("office.newOrder.details") })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-lg border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("office.newOrder.fields.branch") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: branchId,
							onValueChange: setBranchId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("office.newOrder.placeholders.branch") }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (branches.data ?? []).map((branch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: branch.id,
								children: branch.name
							}, branch.id)) })]
						}),
						branchError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-destructive",
							children: branchError
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "new-order-notes",
						children: t("office.newOrder.fields.notes")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "new-order-notes",
						value: notes,
						onChange: (e) => setNotes(e.target.value)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("office.newOrder.items") })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg border bg-card p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderItemsEditor, {
					items,
					onChange: setItems,
					products: products.data ?? [],
					error: itemsError
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					disabled: create.isPending,
					onClick: () => void submit(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), t("office.newOrder.actions.saveDraft")]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: create.isPending,
					onClick: () => void submit(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), t("office.newOrder.actions.send")]
				})]
			})
		]
	})] });
}
var SplitComponent = NewOrderPage;
//#endregion
export { SplitComponent as component };
