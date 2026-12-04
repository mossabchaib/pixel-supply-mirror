import { t as supabase } from "./client-CYrU9eYM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { c as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { a as useQueryClient, n as queryOptions, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/QueryError-Dui3_MOi.js
var import_jsx_runtime = require_jsx_runtime();
/** Branches are few: load them all (ordered by name). Same {rows,total} shape as the original stub. */
function useBranchesOptions() {
	return queryOptions({
		queryKey: ["admin", "branches"],
		queryFn: async () => {
			const { data, error, count } = await supabase.from("branches").select("*", { count: "exact" }).order("name").limit(1e3);
			if (error) throw error;
			return {
				rows: data,
				total: count ?? data.length
			};
		}
	});
}
function useBranches() {
	return useQuery(useBranchesOptions());
}
/** Insert (no id) or update (with id) a branch. RLS (branches_admin) restricts this to admins. */
function useSaveBranch() {
	const qc = useQueryClient();
	const { t } = useTranslation();
	return useMutation({
		mutationFn: async ({ id, values }) => {
			const { error } = id ? await supabase.from("branches").update(values).eq("id", id) : await supabase.from("branches").insert(values);
			if (error) throw error;
		},
		onSuccess: (_d, v) => {
			toast.success(v.id ? t("admin.branches.toast.updated") : t("admin.branches.toast.created"));
			qc.invalidateQueries({ queryKey: ["admin", "branches"] });
		},
		onError: () => toast.error(t("admin.branches.toast.saveFailed"))
	});
}
function useToggleBranch() {
	const qc = useQueryClient();
	const { t } = useTranslation();
	return useMutation({
		mutationFn: async ({ id, is_active }) => {
			const { error } = await supabase.from("branches").update({ is_active }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: (_d, v) => {
			toast.success(v.is_active ? t("admin.branches.toast.activated") : t("admin.branches.toast.deactivated"));
			qc.invalidateQueries({ queryKey: ["admin", "branches"] });
		},
		onError: () => toast.error(t("admin.branches.toast.saveFailed"))
	});
}
function QueryError({ onRetry }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: TriangleAlert,
		title: t("common.error"),
		description: t("admin.common.errorBody"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: onRetry,
			children: t("common.retry")
		})
	});
}
//#endregion
export { useToggleBranch as i, useBranches as n, useSaveBranch as r, QueryError as t };
