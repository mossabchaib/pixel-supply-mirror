
import { useTranslation } from 'react-i18next';
import { Clock3, ArrowRight, UserRound, History } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { allOrderStatuses, type OrderStatus } from '../lib/orderStatus';
import { formatDateTime } from '../lib/format';
import type { useOrderHistory } from '../api/useOrders';

type HistoryRow = NonNullable<ReturnType<typeof useOrderHistory>['data']>[number];

const isOrderStatus = (value: unknown): value is OrderStatus =>
  typeof value === 'string' &&
  (allOrderStatuses as readonly string[]).includes(value);

/** Parses the status change stored in activity_log.details ({ old, new }). */
export function parseStatusChange(
  details: unknown
): { from: OrderStatus | null; to: OrderStatus | null } {
  const d = (
    typeof details === 'object' && details !== null ? details : {}
  ) as Record<string, unknown>;

  return {
    from: isOrderStatus(d['old']) ? d['old'] : null,
    to: isOrderStatus(d['new']) ? d['new'] : null,
  };
}

/** Admin-only history of status changes (activity_log). */
export function OrderHistoryTable({ rows }: { rows: HistoryRow[] }) {
  const { t } = useTranslation();

  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-muted/20 px-4 py-8">
        <EmptyState
          title={t('orders.history.empty')}
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">
              {t('orders.history.title')}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t('orders.history.subtitle')}
            </p>
          </div>
        </div>

        <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
          {rows.length}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="border-b bg-muted/30 text-xs text-muted-foreground">
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.history.date')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.history.from')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.history.to')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.history.by')}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border/70">
            {rows.map((row) => {
              const { from, to } = parseStatusChange(row.details);

              return (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-muted/30"
                >
                  {/* Date */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <Clock3 className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-medium text-foreground">
                        {formatDateTime(row.created_at)}
                      </span>
                    </div>
                  </td>

                  {/* Previous status */}
                  <td className="px-5 py-4">
                    {from ? (
                      <StatusBadge status={from} />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>

                  {/* New status */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {to ? (
                        <StatusBadge status={to} />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                  </td>

                  {/* Actor */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserRound className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-medium">
                        {row.actor?.full_name || '—'}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t bg-muted/20 px-5 py-3">
        <Clock3 className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {t('orders.history.footer')}
        </span>
      </div>
    </div>
  );
}
