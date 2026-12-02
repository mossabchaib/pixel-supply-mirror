import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { DashboardDeliveryRow, DashboardOrderRow, DashboardPurchaseRow } from '../api/useDashboardData';

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString(i18n.language, { year: 'numeric', month: 'short', day: 'numeric' });

/** Handles loading / error for a query; renders children only when data is ready. */
export function QueryBoundary({ isLoading, isError, onRetry, children }: { isLoading: boolean; isError: boolean; onRetry: () => void; children: ReactNode }) {
  const { t } = useTranslation();
  if (isLoading) return <LoadingSkeleton />;
  if (isError)
    return (
      <EmptyState
        icon={AlertTriangle}
        title={t('dashboard.states.error')}
        action={<Button variant="outline" onClick={onRetry}>{t('dashboard.states.retry')}</Button>}
      />
    );
  return <>{children}</>;
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="section-title"><h2>{title}</h2></div>
      {children}
    </section>
  );
}

export function OrdersTable({ rows, showBranch = true }: { rows: DashboardOrderRow[]; showBranch?: boolean }) {
  const { t } = useTranslation();
  if (rows.length === 0) return <EmptyState />;
  const columns: Column<DashboardOrderRow>[] = [
    {
      key: 'number',
      title: t('dashboard.columns.orderNumber'),
      render: (r) => (
        <Link to="/orders/$id" params={{ id: r.id }} className="font-medium text-primary hover:underline" dir="ltr">
          {r.order_number}
        </Link>
      ),
    },
    ...(showBranch ? [{ key: 'branch', title: t('dashboard.columns.branch'), render: (r: DashboardOrderRow) => r.branches?.name ?? '—' }] : []),
    { key: 'status', title: t('dashboard.columns.status'), render: (r) => <StatusBadge status={r.status} /> },
    { key: 'date', title: t('dashboard.columns.date'), render: (r) => formatDate(r.created_at) },
  ];
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.id}
      searchText={(r) => `${r.order_number} ${r.branches?.name ?? ''}`}
      filters={[...new Set(rows.map((r) => r.status))].map((s) => ({ value: s, label: t(`status.${s}`) }))}
      filterValue={(r) => r.status}
    />
  );
}

export function PurchasesTable({ rows }: { rows: DashboardPurchaseRow[] }) {
  const { t } = useTranslation();
  if (rows.length === 0) return <EmptyState />;
  const columns: Column<DashboardPurchaseRow>[] = [
    {
      key: 'request',
      title: t('dashboard.columns.purchaseOrder'),
      render: (r) => (
        <Link to="/purchasing/requests/$id" params={{ id: r.id }} className="font-medium text-primary hover:underline" dir="ltr">
          {r.orders?.order_number ?? r.id.slice(0, 8)}
        </Link>
      ),
    },
    { key: 'status', title: t('dashboard.columns.status'), render: (r) => <StatusBadge status={r.status} /> },
    { key: 'date', title: t('dashboard.columns.date'), render: (r) => formatDate(r.created_at) },
  ];
  return <DataTable rows={rows} columns={columns} rowKey={(r) => r.id} searchText={(r) => r.orders?.order_number ?? ''} />;
}

export function DeliveriesTable({ rows }: { rows: DashboardDeliveryRow[] }) {
  const { t } = useTranslation();
  if (rows.length === 0) return <EmptyState />;
  const columns: Column<DashboardDeliveryRow>[] = [
    { key: 'bl', title: t('dashboard.columns.blNumber'), render: (r) => <span className="font-medium" dir="ltr">{r.bl_number}</span> },
    { key: 'order', title: t('dashboard.columns.orderNumber'), render: (r) => <span dir="ltr">{r.orders?.order_number ?? '—'}</span> },
    { key: 'status', title: t('dashboard.columns.status'), render: (r) => <StatusBadge status={r.status} /> },
    { key: 'date', title: t('dashboard.columns.date'), render: (r) => formatDate(r.created_at) },
  ];
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.id}
      searchText={(r) => `${r.bl_number} ${r.orders?.order_number ?? ''}`}
      filters={[...new Set(rows.map((r) => r.status))].map((s) => ({ value: s, label: t(`status.${s}`) }))}
      filterValue={(r) => r.status}
    />
  );
}
