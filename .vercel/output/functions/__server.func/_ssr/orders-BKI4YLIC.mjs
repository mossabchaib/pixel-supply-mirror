import { t as supabase } from "./client-CYrU9eYM.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { F as ListChecks, N as Loader, nt as CircleCheck, q as FilePen, x as Plus } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { n as formatDate, t as QueryErrorState } from "./format-DD21hmOe.mjs";
import { n as inProgressStatuses, t as allOrderStatuses } from "./orderStatus-_62dcorr.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-BKI4YLIC.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Orders for the office list. RLS lets office employees read every order,
* so an office employee is filtered to created_by = own id; admin sees all.
*/
function useOfficeOrders(userId, role) {
	return useQuery({
		queryKey: [
			"office",
			"orders",
			role === "admin" ? "all" : userId
		],
		queryFn: async () => {
			let query = supabase.from("orders").select("id, order_number, status, created_at, branch:branches(name), order_items(count)").order("created_at", { ascending: false });
			if (role !== "admin") query = query.eq("created_by", userId);
			const { data, error } = await query;
			if (error) throw error;
			return data;
		}
	});
}
function OrdersPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const orders = useOfficeOrders(viewer.userId, viewer.role);
	const rows = orders.data ?? [];
	const columns = [
		{
			key: "order_number",
			title: t("office.orders.columns.orderNumber"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/orders/$id",
				params: { id: row.id },
				className: "font-medium text-primary hover:underline",
				dir: "ltr",
				children: row.order_number
			})
		},
		{
			key: "branch",
			title: t("office.orders.columns.branch"),
			render: (row) => row.branch?.name ?? "—"
		},
		{
			key: "status",
			title: t("office.orders.columns.status"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: row.status })
		},
		{
			key: "items",
			title: t("office.orders.columns.itemsCount"),
			render: (row) => row.order_items[0]?.count ?? 0
		},
		{
			key: "created_at",
			title: t("office.orders.columns.createdAt"),
			render: (row) => formatDate(row.created_at)
		},
		{
			key: "actions",
			title: "",
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/orders/$id",
					params: { id: row.id },
					children: t("office.orders.actions.view")
				})
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: t("nav.officeOrders"),
		subtitle: t("office.orders.subtitle"),
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/office/orders/new",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), t("office.orders.actions.newOrder")]
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content space-y-6",
		children: orders.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : orders.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryErrorState, { onRetry: () => void orders.refetch() }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("office.orders.stats.total"),
						value: rows.length,
						icon: ListChecks
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("office.orders.stats.drafts"),
						value: rows.filter((r) => r.status === "draft").length,
						icon: FilePen
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("office.orders.stats.inProgress"),
						value: rows.filter((r) => inProgressStatuses.includes(r.status)).length,
						icon: Loader
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("office.orders.stats.delivered"),
						value: rows.filter((r) => r.status === "delivered").length,
						icon: CircleCheck
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("nav.officeOrders") })
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("office.orders.empty.title"),
				description: t("office.orders.empty.description"),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/office/orders/new",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), t("office.orders.actions.newOrder")]
					})
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns,
				rowKey: (row) => row.id,
				searchText: (row) => `${row.order_number} ${row.branch?.name ?? ""}`,
				filters: allOrderStatuses.map((status) => ({
					value: status,
					label: t(`status.${status}`)
				})),
				filterValue: (row) => row.status
			})
		] })
	})] });
}
var SplitComponent = OrdersPage;
//#endregion
export { SplitComponent as component };
