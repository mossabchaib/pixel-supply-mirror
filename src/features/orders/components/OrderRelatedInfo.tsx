
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
  ShoppingCart,
  Truck,
  CalendarDays,
  ArrowUpRight,
  FileText,
} from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { WebRole } from '@/config/access';
import {
  useOrderDeliveryNotes,
  useOrderPurchaseRequests,
} from '../api/useOrders';
import { formatDate } from '../lib/format';

// Who can read each table under RLS (no point querying otherwise).
const purchaseReaders: readonly WebRole[] = [
  'admin',
  'warehouse_manager',
  'purchasing_officer',
];

const deliveryReaders: readonly WebRole[] = [
  'admin',
  'warehouse_manager',
  'office_employee',
  'branch_manager',
];

// Roles allowed to open /purchasing/requests/$id (see routeDefinitions.purchaseDetails).
const purchaseLinkRoles: readonly WebRole[] = [
  'admin',
  'purchasing_officer',
];

/** Read-only purchase requests and delivery notes linked to an order (only what RLS returns). */
export function OrderRelatedInfo({
  orderId,
  role,
}: {
  orderId: string;
  role: WebRole;
}) {
  const { t } = useTranslation();

  const showPurchases = purchaseReaders.includes(role);
  const showDeliveries = deliveryReaders.includes(role);

  const purchases = useOrderPurchaseRequests(orderId, showPurchases);
  const deliveries = useOrderDeliveryNotes(orderId, showDeliveries);

  if (!showPurchases && !showDeliveries) return null;

  const none = (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-4 py-7 text-center">
      <FileText className="mb-2 h-6 w-6 text-muted-foreground/60" />
      <p className="text-sm text-muted-foreground">
        {t('orders.related.none')}
      </p>
    </div>
  );

  const failed = (
    <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3">
      <p className="text-sm text-destructive">
        {t('orders.related.loadFailed')}
      </p>
    </div>
  );

  const loading = (
    <div className="space-y-3 animate-pulse">
      <div className="h-16 rounded-xl bg-muted/60" />
      <div className="h-16 rounded-xl bg-muted/60" />
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Purchase Requests */}
      {showPurchases && (
        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShoppingCart className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  {t('orders.related.purchases')}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t('orders.related.purchaseSubtitle')}
                </p>
              </div>
            </div>

            {!purchases.isLoading && !purchases.isError && (
              <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
                {(purchases.data ?? []).length}
              </span>
            )}
          </div>

          <div className="space-y-3 p-4">
            {purchases.isError
              ? failed
              : purchases.isLoading
                ? loading
                : (purchases.data ?? []).length === 0
                  ? none
                  : (purchases.data ?? []).map((request) => (
                      <div
                        key={request.id}
                        className="flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5 transition-colors hover:border-primary/30"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                            <FileText className="h-4 w-4" />
                          </div>

                          <div className="min-w-0 space-y-1">
                            {purchaseLinkRoles.includes(role) ? (
                              <Link
                                to="/purchasing/requests/$id"
                                params={{ id: request.id }}
                                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                              >
                                {t('orders.related.purchaseRequest')}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            ) : (
                              <span className="text-sm font-semibold">
                                {t('orders.related.purchaseRequest')}
                              </span>
                            )}

                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {formatDate(request.created_at)}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <StatusBadge status={request.status} />
                        </div>
                      </div>
                    ))}
          </div>
        </section>
      )}

      {/* Delivery Notes */}
      {showDeliveries && (
        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Truck className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  {t('orders.related.deliveries')}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t('orders.related.deliverySubtitle')}
                </p>
              </div>
            </div>

            {!deliveries.isLoading && !deliveries.isError && (
              <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
                {(deliveries.data ?? []).length}
              </span>
            )}
          </div>

          <div className="space-y-3 p-4">
            {deliveries.isError
              ? failed
              : deliveries.isLoading
                ? loading
                : (deliveries.data ?? []).length === 0
                  ? none
                  : (deliveries.data ?? []).map((note) => (
                      <div
                        key={note.id}
                        className="flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5 transition-colors hover:border-primary/30"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                            <Truck className="h-4 w-4" />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <p
                              dir="ltr"
                              className="text-sm font-semibold text-start"
                            >
                              {note.bl_number}
                            </p>

                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {formatDate(note.created_at)}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <StatusBadge status={note.status} />
                        </div>
                      </div>
                    ))}
          </div>
        </section>
      )}
    </div>
  );
}
