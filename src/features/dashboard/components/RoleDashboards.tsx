import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { Boxes, CheckCircle2, ClipboardList, FileEdit, Hourglass, PackageCheck, ShoppingCart, Truck, XCircle, Clock, UserCheck, Inbox } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocale } from '@/lib/useLocale';
import { StatCard } from '@/components/shared/StatCard';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { EmptyState } from '@/components/shared/EmptyState';
import { useViewer } from '@/features/auth/hooks/useViewer';
import {
  useAdminDashboard,
  useBranchDashboard,
  useOfficeDashboard,
  usePurchasingDashboard,
  useWarehouseDashboard,
} from '../api/useDashboardData';
import { DeliveriesTable, OrdersTable, PurchasesTable, QueryBoundary, Section } from './DashboardParts';

const grid = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-4';

export function AdminDashboard() {
  const { t } = useTranslation();
  const locale = useLocale();
  const q = useAdminDashboard();
  const statusConfig = { count: { label: t('dashboard.charts.ordersCount'), color: 'var(--chart-1)' } } satisfies ChartConfig;
  const dayConfig = { count: { label: t('dashboard.charts.ordersCount'), color: 'var(--chart-2)' } } satisfies ChartConfig;
  return (
    <QueryBoundary isLoading={q.isLoading} isError={q.isError} onRetry={() => q.refetch()}>
      {q.data && (
        <div className="space-y-6">
          <div className={grid}>
            <StatCard title={t('dashboard.stats.totalOrders')} value={q.data.totals.total} icon={ClipboardList} />
            <StatCard title={t('dashboard.stats.openOrders')} value={q.data.totals.open} icon={Hourglass} />
            <StatCard title={t('dashboard.stats.deliveredOrders')} value={q.data.totals.delivered} icon={CheckCircle2} />
            <StatCard title={t('dashboard.stats.openPurchases')} value={q.data.totals.openPurchases} icon={ShoppingCart} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Section title={t('dashboard.sections.ordersByStatus')}>
              {q.data.byStatus.length === 0 ? (
                <EmptyState />
              ) : (
                <ChartContainer config={statusConfig} className="h-64 w-full">
                  <BarChart data={q.data.byStatus.map((d) => ({ ...d, label: t(`status.${d.status}`) }))}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} interval={0} fontSize={11} />
                    <YAxis allowDecimals={false} orientation="right" tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                  </BarChart>
                </ChartContainer>
              )}
            </Section>
            <Section title={t('dashboard.sections.ordersPerDay')}>
              <ChartContainer config={dayConfig} className="h-64 w-full">
                <LineChart data={q.data.byDay.map((d) => ({ ...d, label: new Date(d.day).toLocaleDateString(locale, { day: 'numeric', month: 'short' }) }))}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} />
                  <YAxis allowDecimals={false} orientation="right" tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line dataKey="count" type="monotone" stroke="var(--color-count)" strokeWidth={2} dot />
                </LineChart>
              </ChartContainer>
            </Section>
          </div>
          <Section title={t('dashboard.sections.recentOrders')}>
            <OrdersTable rows={q.data.recent} />
          </Section>
        </div>
      )}
    </QueryBoundary>
  );
}

export function WarehouseDashboard() {
  const { t } = useTranslation();
  const q = useWarehouseDashboard();
  return (
    <QueryBoundary isLoading={q.isLoading} isError={q.isError} onRetry={() => q.refetch()}>
      {q.data && (
        <div className="space-y-6">
          <div className={grid}>
            <StatCard title={t('dashboard.stats.newIncoming')} value={q.data.counts.sent} icon={Inbox} />
            <StatCard title={t('dashboard.stats.underReview')} value={q.data.counts.review} icon={Clock} />
            <StatCard title={t('dashboard.stats.awaitingPurchase')} value={q.data.counts.awaiting} icon={ShoppingCart} />
            <StatCard title={t('dashboard.stats.preparing')} value={q.data.counts.preparing} detail={t('dashboard.stats.readyDetail', { count: q.data.counts.ready })} icon={Boxes} />
          </div>
          <Section title={t('dashboard.sections.pendingIncoming')}>
            <OrdersTable rows={q.data.incoming} />
          </Section>
        </div>
      )}
    </QueryBoundary>
  );
}

export function OfficeDashboard() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const q = useOfficeDashboard(viewer.userId);
  return (
    <QueryBoundary isLoading={q.isLoading} isError={q.isError} onRetry={() => q.refetch()}>
      {q.data && (
        <div className="space-y-6">
          <div className={grid}>
            <StatCard title={t('dashboard.stats.drafts')} value={q.data.counts.drafts} icon={FileEdit} />
            <StatCard title={t('dashboard.stats.inProgressOrders')} value={q.data.counts.inProgress} icon={Hourglass} />
            <StatCard title={t('dashboard.stats.deliveredOrders')} value={q.data.counts.delivered} icon={CheckCircle2} />
            <StatCard title={t('dashboard.stats.rejectedOrders')} value={q.data.counts.rejected} icon={XCircle} />
          </div>
          <Section title={t('dashboard.sections.myOrders')}>
            <OrdersTable rows={q.data.mine} showBranch />
          </Section>
        </div>
      )}
    </QueryBoundary>
  );
}

export function PurchasingDashboard() {
  const { t } = useTranslation();
  const q = usePurchasingDashboard();
  return (
    <QueryBoundary isLoading={q.isLoading} isError={q.isError} onRetry={() => q.refetch()}>
      {q.data && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard title={t('dashboard.stats.pendingRequests')} value={q.data.counts.pending} icon={ShoppingCart} />
            <StatCard title={t('dashboard.stats.inProgressRequests')} value={q.data.counts.inProgress} icon={Hourglass} />
            <StatCard title={t('dashboard.stats.purchasedRequests')} value={q.data.counts.purchased} icon={PackageCheck} />
          </div>
          <Section title={t('dashboard.sections.openRequests')}>
            <PurchasesTable rows={q.data.open} />
          </Section>
        </div>
      )}
    </QueryBoundary>
  );
}

export function BranchDashboard() {
  const { t } = useTranslation();
  const q = useBranchDashboard();
  return (
    <QueryBoundary isLoading={q.isLoading} isError={q.isError} onRetry={() => q.refetch()}>
      {q.data && (
        <div className="space-y-6">
          <div className={grid}>
            <StatCard title={t('dashboard.stats.awaitingApproval')} value={q.data.counts.pending} icon={UserCheck} />
            <StatCard title={t('dashboard.stats.approvedNotes')} value={q.data.counts.approved} icon={ClipboardList} />
            <StatCard title={t('dashboard.stats.onTheWay')} value={q.data.counts.assigned + q.data.counts.inTransit} icon={Truck} />
            <StatCard title={t('dashboard.stats.deliveredNotes')} value={q.data.counts.delivered} icon={CheckCircle2} />
          </div>
          <Section title={t('dashboard.sections.deliveries')}>
            <DeliveriesTable rows={q.data.rows} />
          </Section>
        </div>
      )}
    </QueryBoundary>
  );
}
