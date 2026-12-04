import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { N as Loader, Q as ClipboardList, nt as CircleCheck, tt as CircleX, yt as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { n as statusTone, t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-Cgqt6B_E.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { n as useBranches, t as QueryError } from "./QueryError-Dui3_MOi.mjs";
import { t as useLocale } from "./useLocale-CNggcC9s.mjs";
import { a as Line, i as XAxis, n as LineChart, o as CartesianGrid, r as YAxis, s as Bar, t as BarChart } from "../_libs/recharts+[...].mjs";
import { n as ChartTooltip, r as ChartTooltipContent, t as ChartContainer } from "./chart-CvTnf9bs.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-vSQsBTvz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE = 1e3;
/** Loads every order (id, status, branch, date) in pages of 1000 so counts are never truncated. */
function useOrdersSummary() {
	return useQuery({
		queryKey: [
			"admin",
			"reports",
			"orders"
		],
		queryFn: async () => {
			const all = [];
			for (let i = 0; i < 100; i++) {
				const { data, error } = await supabase.from("orders").select("id,status,branch_id,created_at").order("created_at", { ascending: false }).order("id").range(i * PAGE, i * PAGE + PAGE - 1);
				if (error) throw error;
				all.push(...data);
				if (data.length < PAGE) break;
			}
			return all;
		}
	});
}
/** Latest 500 activity entries (admin-only via RLS), joined with the user's name. */
function useActivityLog() {
	return useQuery({
		queryKey: ["admin", "activity"],
		queryFn: async () => {
			const { data, error } = await supabase.from("activity_log").select("*, profiles(full_name)").order("created_at", { ascending: false }).limit(500);
			if (error) throw error;
			return data;
		}
	});
}
var orderStatuses = [
	"draft",
	"sent",
	"under_review",
	"approved",
	"awaiting_purchase",
	"preparing",
	"ready_for_delivery",
	"assigned_to_driver",
	"in_delivery",
	"delivered",
	"rejected",
	"cancelled"
];
var inProgress = /* @__PURE__ */ new Set([
	"sent",
	"under_review",
	"approved",
	"awaiting_purchase",
	"preparing",
	"ready_for_delivery",
	"assigned_to_driver",
	"in_delivery"
]);
var isStatus = (v) => typeof v === "string" && v in statusTone;
var dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
var fmtDate = (iso, locale) => new Date(iso).toLocaleString(locale);
function transition(details) {
	if (details && typeof details === "object" && !Array.isArray(details)) {
		const old = details["old"];
		const next = details["new"];
		return {
			from: isStatus(old) ? old : null,
			to: isStatus(next) ? next : null
		};
	}
	return {
		from: null,
		to: null
	};
}
var logKey = (r) => r.id;
function ReportsPage() {
	const { t } = useTranslation();
	const locale = useLocale();
	const orders = useOrdersSummary();
	const branches = useBranches();
	const log = useActivityLog();
	const entityLabel = (e) => e === "orders" ? t("admin.reports.entity.orders") : e === "purchase_requests" ? t("admin.reports.entity.purchaseRequests") : e === "delivery_notes" ? t("admin.reports.entity.deliveryNotes") : e;
	const actionLabel = (a) => a === "status_changed" ? t("admin.reports.action.statusChanged") : a;
	const stats = (0, import_react.useMemo)(() => {
		const rows = orders.data ?? [];
		return {
			total: rows.length,
			delivered: rows.filter((o) => o.status === "delivered").length,
			progress: rows.filter((o) => inProgress.has(o.status)).length,
			closed: rows.filter((o) => o.status === "rejected" || o.status === "cancelled").length
		};
	}, [orders.data]);
	const byStatus = (0, import_react.useMemo)(() => {
		const counts = /* @__PURE__ */ new Map();
		for (const o of orders.data ?? []) counts.set(o.status, (counts.get(o.status) ?? 0) + 1);
		return orderStatuses.map((s) => ({
			name: t(`status.${s}`),
			orders: counts.get(s) ?? 0
		}));
	}, [orders.data, t]);
	const byBranch = (0, import_react.useMemo)(() => {
		const names = new Map((branches.data?.rows ?? []).map((b) => [b.id, b.name]));
		const counts = /* @__PURE__ */ new Map();
		for (const o of orders.data ?? []) counts.set(o.branch_id, (counts.get(o.branch_id) ?? 0) + 1);
		return [...counts.entries()].map(([id, orders]) => ({
			name: names.get(id) ?? t("admin.reports.unknownBranch"),
			orders
		})).sort((a, b) => b.orders - a.orders);
	}, [
		orders.data,
		branches.data,
		t
	]);
	const byDay = (0, import_react.useMemo)(() => {
		const today = /* @__PURE__ */ new Date();
		const buckets = /* @__PURE__ */ new Map();
		for (let i = 29; i >= 0; i--) {
			const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
			buckets.set(dayKey(d), {
				name: `${d.getDate()}/${d.getMonth() + 1}`,
				orders: 0
			});
		}
		for (const o of orders.data ?? []) {
			const b = buckets.get(dayKey(new Date(o.created_at)));
			if (b) b.orders += 1;
		}
		return [...buckets.values()];
	}, [orders.data]);
	const ordersLabel = t("admin.reports.ordersCount");
	const cfg = (n) => ({ orders: {
		label: ordersLabel,
		color: `var(--chart-${n})`
	} });
	const entityFilters = (0, import_react.useMemo)(() => [...new Set((log.data ?? []).map((r) => r.entity))].map((e) => ({
		value: e,
		label: entityLabel(e)
	})), [log.data, t]);
	const logSearch = (0, import_react.useMemo)(() => (r) => {
		const { from, to } = transition(r.details);
		return [
			r.profiles?.full_name ?? "",
			actionLabel(r.action),
			entityLabel(r.entity),
			from ? t(`status.${from}`) : "",
			to ? t(`status.${to}`) : ""
		].join(" ");
	}, [t]);
	const logColumns = (0, import_react.useMemo)(() => [
		{
			key: "date",
			title: t("admin.reports.columns.date"),
			render: (r) => fmtDate(r.created_at, locale)
		},
		{
			key: "user",
			title: t("admin.reports.columns.user"),
			render: (r) => r.profiles?.full_name || "—"
		},
		{
			key: "action",
			title: t("admin.reports.columns.action"),
			render: (r) => actionLabel(r.action)
		},
		{
			key: "entity",
			title: t("admin.reports.columns.entity"),
			render: (r) => entityLabel(r.entity)
		},
		{
			key: "change",
			title: t("admin.reports.columns.change"),
			render: (r) => {
				const { from, to } = transition(r.details);
				if (!from && !to) return "—";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						from ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: from }) : "—",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 text-muted-foreground ltr:rotate-180" }),
						to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: to }) : "—"
					]
				});
			}
		}
	], [t, locale]);
	const loading = orders.isLoading || branches.isLoading;
	const failed = orders.isError || branches.isError;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: t("nav.reports"),
			subtitle: t("admin.reports.subtitle")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("admin.reports.overview") })
			}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryError, { onRetry: () => {
				orders.refetch();
				branches.refetch();
			} }) : stats.total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("admin.reports.empty.title"),
				description: t("admin.reports.empty.body")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("admin.reports.stats.total"),
							value: stats.total,
							icon: ClipboardList
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("admin.reports.stats.delivered"),
							value: stats.delivered,
							icon: CircleCheck
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("admin.reports.stats.inProgress"),
							value: stats.progress,
							icon: Loader
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("admin.reports.stats.rejectedCancelled"),
							value: stats.closed,
							icon: CircleX
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: t("admin.reports.charts.byStatus") }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							config: cfg(1),
							className: "aspect-auto h-72 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: byStatus,
								layout: "vertical",
								margin: {
									left: 8,
									right: 8
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { horizontal: false }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										type: "number",
										allowDecimals: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										type: "category",
										dataKey: "name",
										width: 110,
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "orders",
										fill: "var(--color-orders)",
										radius: 4
									})
								]
							})
						}) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: t("admin.reports.charts.byBranch") }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							config: cfg(2),
							className: "aspect-auto h-72 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: byBranch,
								margin: {
									left: 8,
									right: 8
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { vertical: false }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "name",
										tickLine: false,
										axisLine: false,
										tickMargin: 8
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										allowDecimals: false,
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "orders",
										fill: "var(--color-orders)",
										radius: 4
									})
								]
							})
						}) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "lg:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: t("admin.reports.charts.byDay") }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
								config: cfg(3),
								className: "aspect-auto h-72 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
									data: byDay,
									margin: {
										left: 8,
										right: 8
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { vertical: false }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "name",
											tickLine: false,
											axisLine: false,
											tickMargin: 8,
											interval: 2
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											allowDecimals: false,
											tickLine: false,
											axisLine: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
											dataKey: "orders",
											type: "monotone",
											stroke: "var(--color-orders)",
											strokeWidth: 2,
											dot: false
										})
									]
								})
							}) })]
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("admin.reports.activityLog") })
			}), log.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {}) : log.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryError, { onRetry: () => void log.refetch() }) : (log.data ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("admin.reports.logEmpty.title"),
				description: t("admin.reports.logEmpty.body")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: log.data ?? [],
				columns: logColumns,
				rowKey: logKey,
				searchText: logSearch,
				filters: entityFilters,
				filterValue: (r) => r.entity
			})]
		})
	] });
}
var SplitComponent = ReportsPage;
//#endregion
export { SplitComponent as component };
