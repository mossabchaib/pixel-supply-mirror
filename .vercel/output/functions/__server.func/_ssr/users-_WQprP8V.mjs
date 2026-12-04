import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { t as Input } from "./input-CZ3u9afb.mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { S as Pencil, b as Power, x as Plus } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as FormModal } from "./FormModal-CJ4n7KYM.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as ConfirmDialog } from "./ConfirmDialog-CuSJNuuZ.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-IlwsC7mc.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { n as useBranches, t as QueryError } from "./QueryError-Dui3_MOi.mjs";
import { t as ActiveBadge } from "./ActiveBadge-DhFEJHUp.mjs";
import { t as Switch } from "./switch-5D3EZswy.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-2udDiHDd.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-D12fWi3K.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rHPtlDg.mjs";
import { i as string, n as boolean, r as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/users-_WQprP8V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
console.log("[users.functions] FILE LOADED");
var uuidLike = string().regex(/^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/, "Invalid id format");
var roleSchema = _enum([
	"admin",
	"office_employee",
	"warehouse_manager",
	"purchasing_officer",
	"branch_manager",
	"driver"
]);
var optionalText = string().trim().max(40).nullable();
var branchSchema = uuidLike.nullable();
var createUserSchema = object({
	email: string().trim().toLowerCase().email().max(254),
	password: string().min(8).max(72),
	full_name: string().trim().min(1).max(120),
	phone: optionalText,
	role: roleSchema,
	branch_id: branchSchema
});
var updateUserSchema = object({
	id: uuidLike,
	full_name: string().trim().min(1).max(120),
	phone: optionalText,
	role: roleSchema,
	branch_id: branchSchema,
	is_active: boolean()
});
var setActiveSchema = object({
	id: uuidLike,
	is_active: boolean()
});
/** Validator wrapper: logs the raw input and the exact zod issues if validation fails. */
function validate(name, schema) {
	return (raw) => {
		const safeRaw = raw && typeof raw === "object" ? {
			...raw,
			password: "***"
		} : raw;
		console.log(`[${name}] raw input:`, safeRaw);
		const result = schema.safeParse(raw);
		if (!result.success) {
			console.error(`[${name}] VALIDATION FAILED:`, JSON.stringify(result.error.issues, null, 2));
			throw result.error;
		}
		console.log(`[${name}] validation OK`);
		return result.data;
	};
}
/** user_roles has no guaranteed unique(user_id): update the existing row, otherwise insert. */
var listUsers = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("fec7c95ddf61a54ebf24c4fa99c4bff2b09e98a22d69c820d5d8cba5fe5e1348"));
var createUser = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("createUser", createUserSchema)).handler(createSsrRpc("52e9a5cd45511f72db355015d0931881cdab168a1d2650a7403de4b1260a79e8"));
var updateUser = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("updateUser", updateUserSchema)).handler(createSsrRpc("39be6dcdc2b003c6c3a1025c7441e83370e8c42bce7aa3bf00815ea320631230"));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("setUserActive", setActiveSchema)).handler(createSsrRpc("1c4cdb0f595774763ae452848ac2e4703dd93aa3f51ec206523cabf0eca7c2a7"));
function useUsers() {
	return useQuery({
		queryKey: ["admin", "users"],
		queryFn: () => listUsers()
	});
}
function useErrorToast(fallback) {
	return (err) => toast.error(err instanceof Error && err.message ? err.message : fallback);
}
function useCreateUser() {
	const qc = useQueryClient();
	const { t } = useTranslation();
	const onError = useErrorToast(t("admin.users.toast.saveFailed"));
	return useMutation({
		mutationFn: (data) => createUser({ data }),
		onSuccess: () => {
			toast.success(t("admin.users.toast.created"));
			qc.invalidateQueries({ queryKey: ["admin", "users"] });
		},
		onError
	});
}
function useUpdateUser() {
	const qc = useQueryClient();
	const { t } = useTranslation();
	const onError = useErrorToast(t("admin.users.toast.saveFailed"));
	return useMutation({
		mutationFn: (data) => updateUser({ data }),
		onSuccess: () => {
			toast.success(t("admin.users.toast.updated"));
			qc.invalidateQueries({ queryKey: ["admin", "users"] });
		},
		onError
	});
}
function useSetUserActive() {
	const qc = useQueryClient();
	const { t } = useTranslation();
	const onError = useErrorToast(t("admin.users.toast.saveFailed"));
	return useMutation({
		mutationFn: (data) => setUserActive({ data }),
		onSuccess: (_r, v) => {
			toast.success(v.is_active ? t("admin.users.toast.activated") : t("admin.users.toast.deactivated"));
			qc.invalidateQueries({ queryKey: ["admin", "users"] });
		},
		onError
	});
}
var userRoles = [
	"admin",
	"office_employee",
	"warehouse_manager",
	"purchasing_officer",
	"branch_manager",
	"driver"
];
var NO_BRANCH = "__none__";
var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function UserFormModal({ open, onOpenChange, user, branches, isSelf, busy, onSubmit }) {
	const { t } = useTranslation();
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("office_employee");
	const [branchId, setBranchId] = (0, import_react.useState)(NO_BRANCH);
	const [active, setActive] = (0, import_react.useState)(true);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const editing = user !== null;
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setFullName(user?.full_name ?? "");
		setEmail(user?.email ?? "");
		setPassword("");
		setPhone(user?.phone ?? "");
		setRole(user?.role ?? "office_employee");
		setBranchId(user?.branch_id ?? NO_BRANCH);
		setActive(user?.is_active ?? true);
		setTouched(false);
	}, [open, user]);
	const required = t("admin.common.required");
	const nameError = touched && !fullName.trim() ? required : "";
	const emailError = touched && !editing && !emailRe.test(email.trim()) ? t("admin.users.validation.emailInvalid") : "";
	const passwordError = touched && !editing && password.length < 8 ? t("admin.users.validation.passwordShort") : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		open,
		onOpenChange,
		busy,
		title: editing ? t("admin.users.edit") : t("admin.users.add"),
		onSubmit: () => {
			setTouched(true);
			if (!fullName.trim()) return;
			if (!editing && (!emailRe.test(email.trim()) || password.length < 8)) return;
			onSubmit({
				email: email.trim(),
				password,
				full_name: fullName.trim(),
				phone: phone.trim() || null,
				role,
				branch_id: branchId === NO_BRANCH ? null : branchId,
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
							htmlFor: "user-name",
							children: t("common.fullName")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "user-name",
							value: fullName,
							onChange: (e) => setFullName(e.target.value),
							"aria-invalid": !!nameError
						}),
						nameError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-destructive",
							children: nameError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "user-email",
							children: t("admin.users.fields.email")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "user-email",
							type: "email",
							dir: "ltr",
							className: "text-start",
							value: email,
							disabled: editing,
							onChange: (e) => setEmail(e.target.value),
							"aria-invalid": !!emailError
						}),
						emailError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-destructive",
							children: emailError
						})
					]
				}),
				!editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "user-password",
							children: t("admin.users.fields.password")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "user-password",
							type: "password",
							dir: "ltr",
							className: "text-start",
							autoComplete: "new-password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							"aria-invalid": !!passwordError
						}),
						passwordError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-destructive",
							children: passwordError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "user-phone",
						children: t("common.phone")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "user-phone",
						type: "tel",
						dir: "ltr",
						className: "text-start",
						value: phone,
						onChange: (e) => setPhone(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("admin.users.fields.role") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: role,
						onValueChange: (v) => setRole(v),
						disabled: isSelf,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: userRoles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r,
							children: t(`roles.${r}`)
						}, r)) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("admin.users.fields.branch") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: branchId,
						onValueChange: setBranchId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: NO_BRANCH,
							children: t("admin.users.noBranch")
						}), branches.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: b.id,
							children: b.name
						}, b.id))] })]
					})]
				}),
				editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "user-active",
						children: t("admin.common.active")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "user-active",
						checked: active,
						onCheckedChange: setActive,
						disabled: isSelf
					})]
				}),
				isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: t("admin.users.selfNote")
				})
			]
		})
	});
}
var searchText = (u) => `${u.full_name} ${u.email} ${u.phone ?? ""}`;
var rowKey = (u) => u.id;
var roleOf = (u) => u.role ?? "";
function UsersPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const { data: users, isLoading, isError, error, refetch } = useUsers();
	if (isError) console.error("users error:", error);
	const { data: branchData } = useBranches();
	const create = useCreateUser();
	const update = useUpdateUser();
	const setActive = useSetUserActive();
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deactivating, setDeactivating] = (0, import_react.useState)(null);
	const branches = (0, import_react.useMemo)(() => branchData?.rows ?? [], [branchData]);
	const branchName = (0, import_react.useMemo)(() => new Map(branches.map((b) => [b.id, b.name])), [branches]);
	const roleFilters = (0, import_react.useMemo)(() => userRoles.map((r) => ({
		value: r,
		label: t(`roles.${r}`)
	})), [t]);
	const openAdd = () => {
		setEditing(null);
		setFormOpen(true);
	};
	const columns = (0, import_react.useMemo)(() => [
		{
			key: "name",
			title: t("common.fullName"),
			render: (u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: u.full_name || "—"
			})
		},
		{
			key: "email",
			title: t("admin.users.fields.email"),
			render: (u) => u.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: u.email
			}) : "—"
		},
		{
			key: "role",
			title: t("admin.users.fields.role"),
			render: (u) => u.role ? t(`roles.${u.role}`) : "—"
		},
		{
			key: "branch",
			title: t("admin.users.fields.branch"),
			render: (u) => u.branch_id ? branchName.get(u.branch_id) ?? "—" : "—"
		},
		{
			key: "phone",
			title: t("common.phone"),
			render: (u) => u.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: u.phone
			}) : "—"
		},
		{
			key: "active",
			title: t("admin.common.status"),
			render: (u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveBadge, { active: u.is_active })
		},
		{
			key: "actions",
			title: t("admin.common.actions"),
			render: (u) => {
				const self = u.id === viewer.userId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						title: t("admin.common.edit"),
						onClick: () => {
							setEditing(u);
							setFormOpen(true);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						title: u.is_active ? t("admin.common.deactivate") : t("admin.common.activate"),
						disabled: setActive.isPending || self && u.is_active,
						onClick: () => u.is_active ? setDeactivating(u) : setActive.mutate({
							id: u.id,
							is_active: true
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4" })
					})]
				});
			}
		}
	], [
		t,
		branchName,
		viewer.userId,
		setActive
	]);
	const submit = (values) => {
		const done = { onSuccess: () => setFormOpen(false) };
		if (editing) update.mutate({
			id: editing.id,
			full_name: values.full_name,
			phone: values.phone,
			role: values.role,
			branch_id: values.branch_id,
			is_active: values.is_active
		}, done);
		else create.mutate({
			email: values.email,
			password: values.password,
			full_name: values.full_name,
			phone: values.phone,
			role: values.role,
			branch_id: values.branch_id
		}, done);
	};
	const rows = users ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: t("nav.users"),
			subtitle: t("admin.users.subtitle"),
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: openAdd,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 me-2" }), t("admin.users.add")]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("admin.users.list") })
			}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryError, { onRetry: () => void refetch() }) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("admin.users.empty.title"),
				description: t("admin.users.empty.body"),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openAdd,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 me-2" }), t("admin.users.add")]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns,
				rowKey,
				searchText,
				filters: roleFilters,
				filterValue: roleOf
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserFormModal, {
			open: formOpen,
			onOpenChange: setFormOpen,
			user: editing,
			branches,
			isSelf: editing?.id === viewer.userId,
			busy: create.isPending || update.isPending,
			onSubmit: submit
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: deactivating !== null,
			onOpenChange: (o) => !o && setDeactivating(null),
			title: t("admin.users.confirm.deactivateTitle"),
			description: t("admin.users.confirm.deactivateBody"),
			busy: setActive.isPending,
			onConfirm: () => {
				if (deactivating) setActive.mutate({
					id: deactivating.id,
					is_active: false
				}, { onSettled: () => setDeactivating(null) });
			}
		})
	] });
}
var SplitComponent = UsersPage;
//#endregion
export { SplitComponent as component };
