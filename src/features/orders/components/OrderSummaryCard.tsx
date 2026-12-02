
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Hash,
  GitBranch,
  UserRound,
  CalendarDays,
  FileText,
  Building2,
} from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { OrderDetails } from '../api/useOrders';
import { formatDateTime } from '../lib/format';

/** Read-only summary of an order. Reusable by every role. */
export function OrderSummaryCard({ order }: { order: OrderDetails }) {
  const { t } = useTranslation();

  const fields: {
    label: string;
    value: ReactNode;
    icon: ReactNode;
  }[] = [
    {
      label: t('orders.fields.branch'),
      value: order.branch?.name ?? '—',
      icon: <Building2 className="h-4 w-4" />,
    },
    {
      label: t('orders.fields.creator'),
      value: order.creator?.full_name || '—',
      icon: <UserRound className="h-4 w-4" />,
    },
    {
      label: t('orders.fields.createdAt'),
      value: formatDateTime(order.created_at),
      icon: <CalendarDays className="h-4 w-4" />,
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      {/* Order Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-muted/20 px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Hash className="h-5 w-5" />
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {t('orders.fields.orderNumber')}
            </p>
            <p
              dir="ltr"
              className="mt-1 text-lg font-bold tracking-tight text-start"
            >
              {order.order_number}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {t('orders.fields.status')}
          </span>
          <StatusBadge status={order.status} />
        </div>
      </div>

      {/* Information Grid */}
      <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <div
            key={field.label}
            className="flex min-w-0 items-start gap-3 bg-card p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              {field.icon}
            </div>

            <div className="min-w-0 space-y-1.5">
              <dt className="text-xs font-medium text-muted-foreground">
                {field.label}
              </dt>
              <dd className="break-words text-sm font-semibold">
                {field.value}
              </dd>
            </div>
          </div>
        ))}
      </div>

      {/* Notes */}
      <div className="border-t p-5 sm:px-6">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <FileText className="h-4 w-4" />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">
              {t('orders.fields.notes')}
            </p>

            <p className="whitespace-pre-wrap break-words text-sm leading-6">
              {order.notes || '—'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
