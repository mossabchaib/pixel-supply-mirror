import { Link } from '@tanstack/react-router';
import { CheckCircle2, FileEdit, ListChecks, Loader, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { PageHeader } from '@/components/shared/PageHeader';
import { StatCard } from '@/components/shared/StatCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { useViewer } from '@/features/auth/hooks/useViewer';
import { QueryErrorState } from '@/features/orders/components/QueryErrorState';
import { formatDate } from '@/features/orders/lib/format';
import { allOrderStatuses, inProgressStatuses } from '@/features/orders/lib/orderStatus';
import { useOfficeOrders, type OfficeOrderRow } from '../api/useOfficeOrders';

export function OrdersPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const orders = useOfficeOrders(viewer.userId, viewer.role);
  const rows = orders.data ?? [];

  const columns: Column<OfficeOrderRow>[] = [
    {
      key: 'order_number',
      title: t('office.orders.columns.orderNumber'),
      render: (row) => (
        <Link to="/orders/$id" params={{ id: row.id }} className="font-medium text-primary hover:underline" dir="ltr">
          {row.order_number}
        </Link>
      ),
    },
    { key: 'branch', title: t('office.orders.columns.branch'), render: (row) => row.branch?.name ?? '—' },
    { key: 'status', title: t('office.orders.columns.status'), render: (row) => <StatusBadge status={row.status} /> },
    { key: 'items', title: t('office.orders.columns.itemsCount'), render: (row) => row.order_items[0]?.count ?? 0 },
    { key: 'created_at', title: t('office.orders.columns.createdAt'), render: (row) => formatDate(row.created_at) },
    {
      key: 'actions',
      title: '',
      render: (row) => (
        <Button asChild variant="outline" size="sm">
          <Link to="/orders/$id" params={{ id: row.id }}>
            {t('office.orders.actions.view')}
          </Link>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t('nav.officeOrders')}
        subtitle={t('office.orders.subtitle')}
        actions={
          <Button asChild>
            <Link to="/office/orders/new">
              <Plus className="h-4 w-4" />
              {t('office.orders.actions.newOrder')}
            </Link>
          </Button>
        }
      />
      <section className="page-content space-y-6">
        {orders.isLoading ? (
          <LoadingSkeleton />
        ) : orders.isError ? (
          <QueryErrorState onRetry={() => void orders.refetch()} />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title={t('office.orders.stats.total')} value={rows.length} icon={ListChecks} />
              <StatCard title={t('office.orders.stats.drafts')} value={rows.filter((r) => r.status === 'draft').length} icon={FileEdit} />
              <StatCard title={t('office.orders.stats.inProgress')} value={rows.filter((r) => inProgressStatuses.includes(r.status)).length} icon={Loader} />
              <StatCard title={t('office.orders.stats.delivered')} value={rows.filter((r) => r.status === 'delivered').length} icon={CheckCircle2} />
            </div>
            <div className="section-title">
              <h2>{t('nav.officeOrders')}</h2>
            </div>
            {rows.length === 0 ? (
              <EmptyState
                title={t('office.orders.empty.title')}
                description={t('office.orders.empty.description')}
                action={
                  <Button asChild>
                    <Link to="/office/orders/new">
                      <Plus className="h-4 w-4" />
                      {t('office.orders.actions.newOrder')}
                    </Link>
                  </Button>
                }
              />
            ) : (
              <DataTable
                rows={rows}
                columns={columns}
                rowKey={(row) => row.id}
                searchText={(row) => `${row.order_number} ${row.branch?.name ?? ''}`}
                filters={allOrderStatuses.map((status) => ({ value: status, label: t(`status.${status}`) }))}
                filterValue={(row) => row.status}
              />
            )}
          </>
        )}
      </section>
    </>
  );
}
