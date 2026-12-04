import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { t as Input } from "./input-CZ3u9afb.mjs";
import { S as Pencil, b as Power, x as Plus } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as FormModal } from "./FormModal-CJ4n7KYM.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as ConfirmDialog } from "./ConfirmDialog-CuSJNuuZ.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { i as useToggleBranch, n as useBranches, r as useSaveBranch, t as QueryError } from "./QueryError-Dui3_MOi.mjs";
import { t as ActiveBadge } from "./ActiveBadge-DhFEJHUp.mjs";
import { t as Switch } from "./switch-5D3EZswy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/branches-BOTaf_eO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BranchFormModal({ open, onOpenChange, branch, busy, onSubmit }) {
	const { t } = useTranslation();
	const [name, setName] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [active, setActive] = (0, import_react.useState)(true);
	const [touched, setTouched] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setName(branch?.name ?? "");
		setAddress(branch?.address ?? "");
		setPhone(branch?.phone ?? "");
		setActive(branch?.is_active ?? true);
		setTouched(false);
	}, [open, branch]);
	const nameMissing = touched && !name.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		open,
		onOpenChange,
		busy,
		title: branch ? t("admin.branches.edit") : t("admin.branches.add"),
		onSubmit: () => {
			setTouched(true);
			if (!name.trim()) return;
			onSubmit({
				name: name.trim(),
				address: address.trim() || null,
				phone: phone.trim() || null,
				is_active: active
			});
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "branch-name",
							children: t("admin.branches.fields.name")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "branch-name",
							value: name,
							onChange: (e) => setName(e.target.value),
							"aria-invalid": nameMissing
						}),
						nameMissing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-destructive",
							children: t("admin.common.required")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "branch-address",
						children: t("admin.branches.fields.address")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "branch-address",
						value: address,
						onChange: (e) => setAddress(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "branch-phone",
						children: t("common.phone")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "branch-phone",
						type: "tel",
						dir: "ltr",
						className: "text-start",
						value: phone,
						onChange: (e) => setPhone(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "branch-active",
						children: t("admin.common.active")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "branch-active",
						checked: active,
						onCheckedChange: setActive
					})]
				})
			]
		})
	});
}
var searchText = (b) => `${b.name} ${b.address ?? ""} ${b.phone ?? ""}`;
var rowKey = (b) => b.id;
function BranchesPage() {
	const { t } = useTranslation();
	const { data, isLoading, isError, refetch } = useBranches();
	const save = useSaveBranch();
	const toggle = useToggleBranch();
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deactivating, setDeactivating] = (0, import_react.useState)(null);
	const openAdd = () => {
		setEditing(null);
		setFormOpen(true);
	};
	const columns = (0, import_react.useMemo)(() => [
		{
			key: "name",
			title: t("admin.branches.fields.name"),
			render: (b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: b.name
			})
		},
		{
			key: "address",
			title: t("admin.branches.fields.address"),
			render: (b) => b.address || "—"
		},
		{
			key: "phone",
			title: t("common.phone"),
			render: (b) => b.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: b.phone
			}) : "—"
		},
		{
			key: "active",
			title: t("admin.common.status"),
			render: (b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveBadge, { active: b.is_active })
		},
		{
			key: "actions",
			title: t("admin.common.actions"),
			render: (b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					title: t("admin.common.edit"),
					onClick: () => {
						setEditing(b);
						setFormOpen(true);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					title: b.is_active ? t("admin.common.deactivate") : t("admin.common.activate"),
					disabled: toggle.isPending,
					onClick: () => b.is_active ? setDeactivating(b) : toggle.mutate({
						id: b.id,
						is_active: true
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4" })
				})]
			})
		}
	], [t, toggle]);
	const rows = data?.rows ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: t("nav.branches"),
			subtitle: t("admin.branches.subtitle"),
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: openAdd,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 me-2" }), t("admin.branches.add")]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("admin.branches.list") })
			}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryError, { onRetry: () => void refetch() }) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("admin.branches.empty.title"),
				description: t("admin.branches.empty.body"),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openAdd,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 me-2" }), t("admin.branches.add")]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns,
				rowKey,
				searchText
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BranchFormModal, {
			open: formOpen,
			onOpenChange: setFormOpen,
			branch: editing,
			busy: save.isPending,
			onSubmit: (values) => save.mutate({
				id: editing?.id,
				values
			}, { onSuccess: () => setFormOpen(false) })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: deactivating !== null,
			onOpenChange: (o) => !o && setDeactivating(null),
			title: t("admin.branches.confirm.deactivateTitle"),
			description: t("admin.branches.confirm.deactivateBody", { name: deactivating?.name }),
			busy: toggle.isPending,
			onConfirm: () => {
				if (deactivating) toggle.mutate({
					id: deactivating.id,
					is_active: false
				}, { onSettled: () => setDeactivating(null) });
			}
		})
	] });
}
var SplitComponent = BranchesPage;
//#endregion
export { SplitComponent as component };
