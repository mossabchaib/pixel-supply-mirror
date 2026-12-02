
import { useTranslation } from 'react-i18next';
import { OrderTimeline } from '@/components/shared/OrderTimeline';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { Status } from '@/components/shared/status';
import {
  AlertCircle,
  Clock3,
  GitBranch,
} from 'lucide-react';
import type { OrderDetails } from '../api/useOrders';
import { formatDate } from '../lib/format';
import { isOffFlow, orderFlow, type OrderStatus } from '../lib/orderStatus';

type Event = {
  status: Status;
  date: string;
  completed: boolean;
};

/**
 * Builds the timeline events for an order.
 * `reached` (optional, admin-only data from activity_log) lets a cancelled order show the steps it really went through.
 */
export function buildOrderTimeline(
  order: { status: OrderStatus; created_at: string },
  reached?: OrderStatus[]
): Event[] {
  const created = formatDate(order.created_at);

  const step = (
    status: OrderStatus,
    index: number,
    completed: boolean
  ): Event => ({
    status,
    date: index === 0 ? created : '',
    completed,
  });

  const flowIndex = (orderFlow as readonly OrderStatus[]).indexOf(
    order.status
  );

  if (!isOffFlow(order.status)) {
    return orderFlow.map((status, index) =>
      step(status, index, index <= flowIndex)
    );
  }

  if (order.status === 'awaiting_purchase') {
    const before = orderFlow
      .slice(0, 3)
      .map((status, index) => step(status, index, true));

    const after = orderFlow
      .slice(4)
      .map((status) => step(status, 1, false));

    return [
      ...before,
      {
        status: 'awaiting_purchase',
        date: '',
        completed: true,
      },
      ...after,
    ];
  }

  if (order.status === 'rejected') {
    const before = orderFlow
      .slice(0, 3)
      .map((status, index) => step(status, index, true));

    return [
      ...before,
      {
        status: 'rejected',
        date: '',
        completed: true,
      },
    ];
  }

  // cancelled
  const seen = new Set<OrderStatus>(['draft', ...(reached ?? [])]);

  const before = orderFlow
    .filter((status) => seen.has(status))
    .map((status, index) => step(status, index, true));

  return [
    ...before,
    {
      status: 'cancelled',
      date: '',
      completed: true,
    },
  ];
}

/** Order timeline; shows the off-flow state (rejected / cancelled / awaiting purchase) clearly with its badge. */
export function OrderStatusTimeline({
  order,
  reached,
}: {
  order: OrderDetails;
  reached?: OrderStatus[];
}) {
  const { t } = useTranslation();

  const notes: Partial<Record<OrderStatus, string>> = {
    rejected: t('orders.timeline.rejected'),
    cancelled: t('orders.timeline.cancelled'),
    awaiting_purchase: t('orders.timeline.awaitingPurchase'),
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GitBranch className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              {t('orders.timeline.title')}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t('orders.timeline.subtitle')}
            </p>
          </div>
        </div>

        <StatusBadge status={order.status} />
      </div>

      {/* Off-flow status notice */}
      {isOffFlow(order.status) && (
        <div className="mx-4 mt-4 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground">
            <AlertCircle className="h-4 w-4" />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">
                {t('orders.timeline.statusNotice')}
              </span>
              <StatusBadge status={order.status} />
            </div>

            <p className="text-xs leading-5 text-muted-foreground">
              {notes[order.status]}
            </p>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="p-5">
        <OrderTimeline events={buildOrderTimeline(order, reached)} />
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t bg-muted/20 px-5 py-3">
        <Clock3 className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {t('orders.timeline.footer')}
        </span>
      </div>
    </div>
  );
}
