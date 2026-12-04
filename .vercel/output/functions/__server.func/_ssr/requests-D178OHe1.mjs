import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as PackageSearch, O as PackageCheck, X as Clock, _t as ArrowUpLeft, d as ShoppingCart, rt as CircleAlert } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { t as Card } from "./card-Cgqt6B_E.mjs";
import { s as usePurchaseRequests, t as formatDate } from "./format-C9Tq2R2K.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/requests-D178OHe1.js
var import_jsx_runtime = require_jsx_runtime();
var statusFilters = [
	"pending",
	"in_progress",
	"purchased",
	"cancelled"
];
function RequestsPage() {
	const { t } = useTranslation();
	const { data, isLoading, isError, refetch } = usePurchaseRequests();
	const title = t("nav.purchaseRequests");
	const subtitle = t("purchasing.subtitle");
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (isError || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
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
	const count = (status) => data.filter((row) => row.status === status).length;
	const columns = [
		{
			key: "order",
			title: t("purchasing.columns.order"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: row.orders?.order_number ?? "—"
				})]
			})
		},
		{
			key: "branch",
			title: t("purchasing.columns.branch"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium text-foreground",
				children: row.orders?.branches?.name ?? "—"
			})
		},
		{
			key: "items",
			title: t("purchasing.columns.items"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageSearch, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums",
					children: row.purchase_request_items.length
				})]
			})
		},
		{
			key: "status",
			title: t("purchasing.columns.status"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: row.status })
		},
		{
			key: "date",
			title: t("purchasing.columns.date"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted-foreground",
				children: formatDate(row.created_at)
			})
		},
		{
			key: "actions",
			title: "",
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				className: "h-9 gap-2 rounded-xl px-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/purchasing/requests/$id",
					params: { id: row.id },
					children: [t("purchasing.open"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpLeft, { className: "size-3.5" })]
				})
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-content space-y-7",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: Clock,
					title: t("purchasing.stats.pending"),
					value: count("pending")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: PackageSearch,
					title: t("purchasing.stats.inProgress"),
					value: count("in_progress")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: PackageCheck,
					title: t("purchasing.stats.purchased"),
					value: count("purchased")
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "overflow-hidden rounded-2xl border shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: t("purchasing.listTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("purchasing.requestsCount", { count: data.length })
					})] })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-3 sm:p-5",
				children: data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: t("purchasing.empty"),
					description: t("purchasing.emptyBody")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: data,
					rowKey: (row) => row.id,
					columns,
					searchText: (row) => `${row.orders?.order_number ?? ""} ${row.orders?.branches?.name ?? ""}`,
					filters: statusFilters.map((value) => ({
						value,
						label: t(`status.${value}`)
					})),
					filterValue: (row) => row.status
				})
			})]
		})]
	})] });
}
var SplitComponent = RequestsPage;
//#endregion
export { SplitComponent as component };
