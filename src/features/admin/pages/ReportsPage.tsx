import { useMemo } from "react";
import { ArrowLeft, CheckCircle2, ClipboardList, Loader, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocale } from "@/lib/useLocale";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { statusTone, type Status } from "@/components/shared/status";
import { useBranches } from "../api/useBranches";
import { useActivityLog, useOrdersSummary, type ActivityRow } from "../api/useReports";
import { QueryError } from "../components/QueryError";

const orderStatuses = [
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
  "cancelled",
] as const;
const inProgress = new Set<string>([
  "sent",
  "under_review",
  "approved",
  "awaiting_purchase",
  "preparing",
  "ready_for_delivery",
  "assigned_to_driver",
  "in_delivery",
]);

const isStatus = (v: unknown): v is Status => typeof v === "string" && v in statusTone;
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const fmtDate = (iso: string, locale: string) => new Date(iso).toLocaleString(locale);

function transition(details: ActivityRow["details"]): { from: Status | null; to: Status | null } {
  if (details && typeof details === "object" && !Array.isArray(details)) {
    const old = details["old"];
    const next = details["new"];
    return { from: isStatus(old) ? old : null, to: isStatus(next) ? next : null };
  }
  return { from: null, to: null };
}

const logKey = (r: ActivityRow) => r.id;

export function ReportsPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const orders = useOrdersSummary();
  const branches = useBranches();
  const log = useActivityLog();

  const entityLabel = (e: string) =>
    e === "orders"
      ? t("admin.reports.entity.orders")
      : e === "purchase_requests"
        ? t("admin.reports.entity.purchaseRequests")
        : e === "delivery_notes"
          ? t("admin.reports.entity.deliveryNotes")
          : e;
  const actionLabel = (a: string) =>
    a === "status_changed"
      ? t("admin.reports.action.statusChanged")
      : a;

  const stats = useMemo(() => {
    const rows = orders.data ?? [];
    return {
      total: rows.length,
      delivered: rows.filter((o) => o.status === "delivered").length,
      progress: rows.filter((o) => inProgress.has(o.status)).length,
      closed: rows.filter((o) => o.status === "rejected" || o.status === "cancelled").length,
    };
  }, [orders.data]);

  const byStatus = useMemo(() => {
    const counts = new Map<string, number>();
    for (const o of orders.data ?? []) counts.set(o.status, (counts.get(o.status) ?? 0) + 1);
    return orderStatuses.map((s) => ({ name: t(`status.${s}`), orders: counts.get(s) ?? 0 }));
  }, [orders.data, t]);

  const byBranch = useMemo(() => {
    const names = new Map((branches.data?.rows ?? []).map((b) => [b.id, b.name]));
    const counts = new Map<string, number>();
    for (const o of orders.data ?? []) counts.set(o.branch_id, (counts.get(o.branch_id) ?? 0) + 1);
    return [...counts.entries()]
      .map(([id, orders]) => ({
        name: names.get(id) ?? t("admin.reports.unknownBranch"),
        orders,
      }))
      .sort((a, b) => b.orders - a.orders);
  }, [orders.data, branches.data, t]);

  const byDay = useMemo(() => {
    const today = new Date();
    const buckets = new Map<string, { name: string; orders: number }>();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      buckets.set(dayKey(d), { name: `${d.getDate()}/${d.getMonth() + 1}`, orders: 0 });
    }
    for (const o of orders.data ?? []) {
      const b = buckets.get(dayKey(new Date(o.created_at)));
      if (b) b.orders += 1;
    }
    return [...buckets.values()];
  }, [orders.data]);

  const ordersLabel = t("admin.reports.ordersCount");
  const cfg = (n: 1 | 2 | 3): ChartConfig => ({
    orders: { label: ordersLabel, color: `var(--chart-${n})` },
  });

  const entityFilters = useMemo(
    () =>
      [...new Set((log.data ?? []).map((r) => r.entity))].map((e) => ({
        value: e,
        label: entityLabel(e),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [log.data, t],
  );
  const logSearch = useMemo(
    () => (r: ActivityRow) => {
      const { from, to } = transition(r.details);
      return [
        r.profiles?.full_name ?? "",
        actionLabel(r.action),
        entityLabel(r.entity),
        from ? t(`status.${from}`) : "",
        to ? t(`status.${to}`) : "",
      ].join(" ");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t],
  );
  const logColumns = useMemo<Column<ActivityRow>[]>(
    () => [
      {
        key: "date",
        title: t("admin.reports.columns.date"),
        render: (r) => fmtDate(r.created_at, locale),
      },
      {
        key: "user",
        title: t("admin.reports.columns.user"),
        render: (r) => r.profiles?.full_name || "—",
      },
      {
        key: "action",
        title: t("admin.reports.columns.action"),
        render: (r) => actionLabel(r.action),
      },
      {
        key: "entity",
        title: t("admin.reports.columns.entity"),
        render: (r) => entityLabel(r.entity),
      },
      {
        key: "change",
        title: t("admin.reports.columns.change"),
        render: (r) => {
          const { from, to } = transition(r.details);
          if (!from && !to) return "—";
          return (
            <div className="flex items-center gap-2">
              {from ? <StatusBadge status={from} /> : "—"}
              <ArrowLeft className="h-4 w-4 text-muted-foreground ltr:rotate-180" />
              {to ? <StatusBadge status={to} /> : "—"}
            </div>
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, locale],
  );

  const loading = orders.isLoading || branches.isLoading;
  const failed = orders.isError || branches.isError;

  return (
    <>
      <PageHeader
        title={t("nav.reports")}
        subtitle={t("admin.reports.subtitle")}
      />
      <section className="page-content">
        <div className="section-title">
          <h2>{t("admin.reports.overview")}</h2>
        </div>
        {loading ? (
          <LoadingSkeleton />
        ) : failed ? (
          <QueryError
            onRetry={() => {
              void orders.refetch();
              void branches.refetch();
            }}
          />
        ) : stats.total === 0 ? (
          <EmptyState
            title={t("admin.reports.empty.title")}
            description={t("admin.reports.empty.body")}
          />
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title={t("admin.reports.stats.total")}
                value={stats.total}
                icon={ClipboardList}
              />
              <StatCard
                title={t("admin.reports.stats.delivered")}
                value={stats.delivered}
                icon={CheckCircle2}
              />
              <StatCard
                title={t("admin.reports.stats.inProgress")}
                value={stats.progress}
                icon={Loader}
              />
              <StatCard
                title={t("admin.reports.stats.rejectedCancelled")}
                value={stats.closed}
                icon={XCircle}
              />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {t("admin.reports.charts.byStatus")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={cfg(1)} className="aspect-auto h-72 w-full">
                    <BarChart data={byStatus} layout="vertical" margin={{ left: 8, right: 8 }}>
                      <CartesianGrid horizontal={false} />
                      <XAxis type="number" allowDecimals={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={110}
                        tickLine={false}
                        axisLine={false}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="orders" fill="var(--color-orders)" radius={4} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>
                    {t("admin.reports.charts.byBranch")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={cfg(2)} className="aspect-auto h-72 w-full">
                    <BarChart data={byBranch} margin={{ left: 8, right: 8 }}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                      <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="orders" fill="var(--color-orders)" radius={4} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>
                    {t("admin.reports.charts.byDay")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={cfg(3)} className="aspect-auto h-72 w-full">
                    <LineChart data={byDay} margin={{ left: 8, right: 8 }}>
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        interval={2}
                      />
                      <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        dataKey="orders"
                        type="monotone"
                        stroke="var(--color-orders)"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>

      <section className="page-content">
        <div className="section-title">
          <h2>{t("admin.reports.activityLog")}</h2>
        </div>
        {log.isLoading ? (
          <LoadingSkeleton />
        ) : log.isError ? (
          <QueryError onRetry={() => void log.refetch()} />
        ) : (log.data ?? []).length === 0 ? (
          <EmptyState
            title={t("admin.reports.logEmpty.title")}
            description={t("admin.reports.logEmpty.body")}
          />
        ) : (
          <DataTable
            rows={log.data ?? []}
            columns={logColumns}
            rowKey={logKey}
            searchText={logSearch}
            filters={entityFilters}
            filterValue={(r) => r.entity}
          />
        )}
      </section>
    </>
  );
}
