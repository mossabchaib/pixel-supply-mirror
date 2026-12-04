import { t as supabase } from "./client-CYrU9eYM.mjs";
import { t as routeDefinitions } from "./routes-cQ7B8FGh.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { B as Hourglass, O as PackageCheck, Q as ClipboardList, X as Clock, c as TriangleAlert, d as ShoppingCart, nt as CircleCheck, o as UserCheck, pt as Boxes, q as FilePen, s as Truck, tt as CircleX, z as Inbox } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { t as useLocale } from "./useLocale-CNggcC9s.mjs";
import { a as Line, i as XAxis, n as LineChart, o as CartesianGrid, r as YAxis, s as Bar, t as BarChart } from "../_libs/recharts+[...].mjs";
import { n as ChartTooltip, r as ChartTooltipContent, t as ChartContainer } from "./chart-CvTnf9bs.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-0S45nDHk.js
var import_jsx_runtime = require_jsx_runtime();
var ORDER_COLUMNS = "id,order_number,status,created_at,branches(name)";
async function countOrders(statuses, createdBy) {
	let q = supabase.from("orders").select("id", {
		count: "exact",
		head: true
	}).in("status", statuses);
	if (createdBy) q = q.eq("created_by", createdBy);
	const { count, error } = await q;
	if (error) throw error;
	return count ?? 0;
}
/** Admin: totals, recent orders and chart data (last 30 days). */
function useAdminDashboard() {
	return useQuery({
		queryKey: ["dashboard", "admin"],
		queryFn: async () => {
			const since = (/* @__PURE__ */ new Date(Date.now() - 2592e6)).toISOString();
			const [recent, series, total, open, delivered, purchases] = await Promise.all([
				supabase.from("orders").select(ORDER_COLUMNS).order("created_at", { ascending: false }).limit(20),
				supabase.from("orders").select("status,created_at").gte("created_at", since).limit(1e3),
				supabase.from("orders").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("orders").select("id", {
					count: "exact",
					head: true
				}).in("status", [
					"sent",
					"under_review",
					"approved",
					"awaiting_purchase",
					"preparing",
					"ready_for_delivery",
					"assigned_to_driver",
					"in_delivery"
				]),
				supabase.from("orders").select("id", {
					count: "exact",
					head: true
				}).eq("status", "delivered"),
				supabase.from("purchase_requests").select("id", {
					count: "exact",
					head: true
				}).in("status", ["pending", "in_progress"])
			]);
			for (const r of [
				recent,
				series,
				total,
				open,
				delivered,
				purchases
			]) if (r.error) throw r.error;
			const byStatus = {};
			const byDay = {};
			for (let i = 6; i >= 0; i--) byDay[(/* @__PURE__ */ new Date(Date.now() - i * 864e5)).toISOString().slice(0, 10)] = 0;
			for (const o of series.data ?? []) {
				byStatus[o.status] = (byStatus[o.status] ?? 0) + 1;
				const day = o.created_at.slice(0, 10);
				if (day in byDay) byDay[day] += 1;
			}
			return {
				totals: {
					total: total.count ?? 0,
					open: open.count ?? 0,
					delivered: delivered.count ?? 0,
					openPurchases: purchases.count ?? 0
				},
				recent: recent.data ?? [],
				byStatus: Object.entries(byStatus).map(([status, count]) => ({
					status,
					count
				})),
				byDay: Object.entries(byDay).map(([day, count]) => ({
					day,
					count
				}))
			};
		}
	});
}
/** Warehouse manager: orders waiting for stock check + workload counters. */
function useWarehouseDashboard() {
	return useQuery({
		queryKey: ["dashboard", "warehouse"],
		queryFn: async () => {
			const [incoming, sent, review, awaiting, preparing, ready] = await Promise.all([
				supabase.from("orders").select(ORDER_COLUMNS).in("status", ["sent", "under_review"]).order("created_at", { ascending: true }).limit(50),
				countOrders(["sent"]),
				countOrders(["under_review"]),
				countOrders(["awaiting_purchase"]),
				countOrders(["preparing"]),
				countOrders(["ready_for_delivery"])
			]);
			if (incoming.error) throw incoming.error;
			return {
				incoming: incoming.data ?? [],
				counts: {
					sent,
					review,
					awaiting,
					preparing,
					ready
				}
			};
		}
	});
}
/** Office employee: only the orders created by the current user (RLS lets office read all orders). */
function useOfficeDashboard(userId) {
	return useQuery({
		queryKey: [
			"dashboard",
			"office",
			userId
		],
		queryFn: async () => {
			const [mine, drafts, inProgress, delivered, rejected] = await Promise.all([
				supabase.from("orders").select(ORDER_COLUMNS).eq("created_by", userId).order("created_at", { ascending: false }).limit(50),
				countOrders(["draft"], userId),
				countOrders([
					"sent",
					"under_review",
					"approved",
					"awaiting_purchase",
					"preparing",
					"ready_for_delivery",
					"assigned_to_driver",
					"in_delivery"
				], userId),
				countOrders(["delivered"], userId),
				countOrders(["rejected"], userId)
			]);
			if (mine.error) throw mine.error;
			return {
				mine: mine.data ?? [],
				counts: {
					drafts,
					inProgress,
					delivered,
					rejected
				}
			};
		}
	});
}
/** Purchasing officer: open purchase requests. */
function usePurchasingDashboard() {
	return useQuery({
		queryKey: ["dashboard", "purchasing"],
		queryFn: async () => {
			const [open, pending, inProgress, purchased] = await Promise.all([
				supabase.from("purchase_requests").select("id,status,created_at,orders(order_number)").in("status", ["pending", "in_progress"]).order("created_at", { ascending: true }).limit(50),
				supabase.from("purchase_requests").select("id", {
					count: "exact",
					head: true
				}).eq("status", "pending"),
				supabase.from("purchase_requests").select("id", {
					count: "exact",
					head: true
				}).eq("status", "in_progress"),
				supabase.from("purchase_requests").select("id", {
					count: "exact",
					head: true
				}).eq("status", "purchased")
			]);
			for (const r of [
				open,
				pending,
				inProgress,
				purchased
			]) if (r.error) throw r.error;
			return {
				open: open.data ?? [],
				counts: {
					pending: pending.count ?? 0,
					inProgress: inProgress.count ?? 0,
					purchased: purchased.count ?? 0
				}
			};
		}
	});
}
/** Branch manager: delivery notes of own branch (RLS-scoped). */
function useBranchDashboard() {
	return useQuery({
		queryKey: ["dashboard", "branch"],
		queryFn: async () => {
			const [rows, ...counts] = await Promise.all([supabase.from("delivery_notes").select("id,bl_number,status,created_at,orders(order_number)").order("created_at", { ascending: false }).limit(50), ...[
				"pending",
				"approved",
				"assigned",
				"in_transit",
				"delivered"
			].map((s) => supabase.from("delivery_notes").select("id", {
				count: "exact",
				head: true
			}).eq("status", s))]);
			for (const r of [rows, ...counts]) if (r.error) throw r.error;
			const [pending, approved, assigned, inTransit, delivered] = counts.map((c) => c.count ?? 0);
			return {
				rows: rows.data ?? [],
				counts: {
					pending,
					approved,
					assigned,
					inTransit,
					delivered
				}
			};
		}
	});
}
var formatDate = (iso) => new Date(iso).toLocaleDateString(i18n_default.language, {
	year: "numeric",
	month: "short",
	day: "numeric"
});
/** Handles loading / error for a query; renders children only when data is ready. */
function QueryBoundary({ isLoading, isError, onRetry, children }) {
	const { t } = useTranslation();
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: TriangleAlert,
		title: t("dashboard.states.error"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: onRetry,
			children: t("dashboard.states.retry")
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title })
		}), children]
	});
}
function OrdersTable({ rows, showBranch = true }) {
	const { t } = useTranslation();
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {});
	const columns = [
		{
			key: "number",
			title: t("dashboard.columns.orderNumber"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/orders/$id",
				params: { id: r.id },
				className: "font-medium text-primary hover:underline",
				dir: "ltr",
				children: r.order_number
			})
		},
		...showBranch ? [{
			key: "branch",
			title: t("dashboard.columns.branch"),
			render: (r) => r.branches?.name ?? "—"
		}] : [],
		{
			key: "status",
			title: t("dashboard.columns.status"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })
		},
		{
			key: "date",
			title: t("dashboard.columns.date"),
			render: (r) => formatDate(r.created_at)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		columns,
		rowKey: (r) => r.id,
		searchText: (r) => `${r.order_number} ${r.branches?.name ?? ""}`,
		filters: [...new Set(rows.map((r) => r.status))].map((s) => ({
			value: s,
			label: t(`status.${s}`)
		})),
		filterValue: (r) => r.status
	});
}
function PurchasesTable({ rows }) {
	const { t } = useTranslation();
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {});
	const columns = [
		{
			key: "request",
			title: t("dashboard.columns.purchaseOrder"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/purchasing/requests/$id",
				params: { id: r.id },
				className: "font-medium text-primary hover:underline",
				dir: "ltr",
				children: r.orders?.order_number ?? r.id.slice(0, 8)
			})
		},
		{
			key: "status",
			title: t("dashboard.columns.status"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })
		},
		{
			key: "date",
			title: t("dashboard.columns.date"),
			render: (r) => formatDate(r.created_at)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		columns,
		rowKey: (r) => r.id,
		searchText: (r) => r.orders?.order_number ?? ""
	});
}
function DeliveriesTable({ rows }) {
	const { t } = useTranslation();
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {});
	const columns = [
		{
			key: "bl",
			title: t("dashboard.columns.blNumber"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				dir: "ltr",
				children: r.bl_number
			})
		},
		{
			key: "order",
			title: t("dashboard.columns.orderNumber"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: r.orders?.order_number ?? "—"
			})
		},
		{
			key: "status",
			title: t("dashboard.columns.status"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })
		},
		{
			key: "date",
			title: t("dashboard.columns.date"),
			render: (r) => formatDate(r.created_at)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		rows,
		columns,
		rowKey: (r) => r.id,
		searchText: (r) => `${r.bl_number} ${r.orders?.order_number ?? ""}`,
		filters: [...new Set(rows.map((r) => r.status))].map((s) => ({
			value: s,
			label: t(`status.${s}`)
		})),
		filterValue: (r) => r.status
	});
}
var grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4";
function AdminDashboard() {
	const { t } = useTranslation();
	const locale = useLocale();
	const q = useAdminDashboard();
	const statusConfig = { count: {
		label: t("dashboard.charts.ordersCount"),
		color: "var(--chart-1)"
	} };
	const dayConfig = { count: {
		label: t("dashboard.charts.ordersCount"),
		color: "var(--chart-2)"
	} };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryBoundary, {
		isLoading: q.isLoading,
		isError: q.isError,
		onRetry: () => q.refetch(),
		children: q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: grid,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("dashboard.stats.totalOrders"),
							value: q.data.totals.total,
							icon: ClipboardList
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("dashboard.stats.openOrders"),
							value: q.data.totals.open,
							icon: Hourglass
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("dashboard.stats.deliveredOrders"),
							value: q.data.totals.delivered,
							icon: CircleCheck
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("dashboard.stats.openPurchases"),
							value: q.data.totals.openPurchases,
							icon: ShoppingCart
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: t("dashboard.sections.ordersByStatus"),
						children: q.data.byStatus.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							config: statusConfig,
							className: "h-64 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: q.data.byStatus.map((d) => ({
									...d,
									label: t(`status.${d.status}`)
								})),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { vertical: false }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tickLine: false,
										axisLine: false,
										interval: 0,
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										allowDecimals: false,
										orientation: "right",
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "count",
										fill: "var(--color-count)",
										radius: 4
									})
								]
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: t("dashboard.sections.ordersPerDay"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							config: dayConfig,
							className: "h-64 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: q.data.byDay.map((d) => ({
									...d,
									label: new Date(d.day).toLocaleDateString(locale, {
										day: "numeric",
										month: "short"
									})
								})),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { vertical: false }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tickLine: false,
										axisLine: false,
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										allowDecimals: false,
										orientation: "right",
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										dataKey: "count",
										type: "monotone",
										stroke: "var(--color-count)",
										strokeWidth: 2,
										dot: true
									})
								]
							})
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: t("dashboard.sections.recentOrders"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrdersTable, { rows: q.data.recent })
				})
			]
		})
	});
}
function WarehouseDashboard() {
	const { t } = useTranslation();
	const q = useWarehouseDashboard();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryBoundary, {
		isLoading: q.isLoading,
		isError: q.isError,
		onRetry: () => q.refetch(),
		children: q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: grid,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.newIncoming"),
						value: q.data.counts.sent,
						icon: Inbox
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.underReview"),
						value: q.data.counts.review,
						icon: Clock
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.awaitingPurchase"),
						value: q.data.counts.awaiting,
						icon: ShoppingCart
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.preparing"),
						value: q.data.counts.preparing,
						detail: t("dashboard.stats.readyDetail", { count: q.data.counts.ready }),
						icon: Boxes
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: t("dashboard.sections.pendingIncoming"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrdersTable, { rows: q.data.incoming })
			})]
		})
	});
}
function OfficeDashboard() {
	const { t } = useTranslation();
	const q = useOfficeDashboard(useViewer().userId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryBoundary, {
		isLoading: q.isLoading,
		isError: q.isError,
		onRetry: () => q.refetch(),
		children: q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: grid,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.drafts"),
						value: q.data.counts.drafts,
						icon: FilePen
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.inProgressOrders"),
						value: q.data.counts.inProgress,
						icon: Hourglass
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.deliveredOrders"),
						value: q.data.counts.delivered,
						icon: CircleCheck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.rejectedOrders"),
						value: q.data.counts.rejected,
						icon: CircleX
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: t("dashboard.sections.myOrders"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrdersTable, {
					rows: q.data.mine,
					showBranch: true
				})
			})]
		})
	});
}
function PurchasingDashboard() {
	const { t } = useTranslation();
	const q = usePurchasingDashboard();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryBoundary, {
		isLoading: q.isLoading,
		isError: q.isError,
		onRetry: () => q.refetch(),
		children: q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.pendingRequests"),
						value: q.data.counts.pending,
						icon: ShoppingCart
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.inProgressRequests"),
						value: q.data.counts.inProgress,
						icon: Hourglass
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.purchasedRequests"),
						value: q.data.counts.purchased,
						icon: PackageCheck
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: t("dashboard.sections.openRequests"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchasesTable, { rows: q.data.open })
			})]
		})
	});
}
function BranchDashboard() {
	const { t } = useTranslation();
	const q = useBranchDashboard();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryBoundary, {
		isLoading: q.isLoading,
		isError: q.isError,
		onRetry: () => q.refetch(),
		children: q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: grid,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.awaitingApproval"),
						value: q.data.counts.pending,
						icon: UserCheck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.approvedNotes"),
						value: q.data.counts.approved,
						icon: ClipboardList
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.onTheWay"),
						value: q.data.counts.assigned + q.data.counts.inTransit,
						icon: Truck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						title: t("dashboard.stats.deliveredNotes"),
						value: q.data.counts.delivered,
						icon: CircleCheck
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: t("dashboard.sections.deliveries"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeliveriesTable, { rows: q.data.rows })
			})]
		})
	});
}
function DashboardPage() {
	const { t } = useTranslation();
	const viewer = useViewer();
	const view = {
		admin: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {}),
		warehouse_manager: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WarehouseDashboard, {}),
		office_employee: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficeDashboard, {}),
		purchasing_officer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchasingDashboard, {}),
		branch_manager: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BranchDashboard, {})
	}[viewer.role];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: t(routeDefinitions.dashboard.title),
		subtitle: t("pages.dashboardSubtitle", { name: viewer.profile.full_name })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content space-y-6",
		children: view
	})] });
}
var SplitComponent = DashboardPage;
//#endregion
export { SplitComponent as component };
