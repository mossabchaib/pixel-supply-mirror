
import { useTranslation } from 'react-i18next';
import { Package, Hash, Layers3, ClipboardList } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import type { OrderItemDetails } from '../api/useOrders';
import { formatQty } from '../lib/format';

/** Read-only items table: product, SKU, unit, requested and available quantities. */
export function OrderItemsTable({ items }: { items: OrderItemDetails[] }) {
  const { t } = useTranslation();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-muted/20 px-4 py-8">
        <EmptyState
          title={t('orders.items.empty')}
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
            <ClipboardList className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              {t('orders.items.title')}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t('orders.items.subtitle')}
            </p>
          </div>
        </div>

        <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
          {items.length}
        </span>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30 text-xs text-muted-foreground">
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.fields.product')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.fields.sku')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.fields.unit')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.fields.requestedQty')}
              </th>
              <th className="px-5 py-3 text-start font-medium">
                {t('orders.fields.availableQty')}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border/70">
            {items.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-muted/30"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <Package className="h-4 w-4" />
                    </div>
                    <span className="font-medium">
                      {item.product?.name ?? '—'}
                    </span>
                  </div>
                </td>

                <td dir="ltr" className="px-5 py-4 text-start">
                  <span className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                    {item.product?.sku ?? '—'}
                  </span>
                </td>

                <td className="px-5 py-4 text-muted-foreground">
                  {item.product?.unit ?? '—'}
                </td>

                <td className="px-5 py-4">
                  <span className="font-semibold tabular-nums">
                    {formatQty(item.requested_qty)}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className="font-semibold tabular-nums">
                    {formatQty(item.available_qty)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="divide-y divide-border/70 sm:hidden">
        {items.map((item, index) => (
          <div key={item.id} className="space-y-3 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Package className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">
                  {item.product?.name ?? '—'}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-muted-foreground"
                  >
                    {item.product?.sku ?? '—'}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">
                    {item.product?.unit ?? '—'}
                  </span>
                </div>
              </div>

              <span className="rounded-lg bg-muted px-2 py-1 text-xs font-medium tabular-nums text-muted-foreground">
                #{index + 1}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Layers3 className="h-3.5 w-3.5" />
                  {t('orders.fields.requestedQty')}
                </div>
                <p className="text-base font-semibold tabular-nums">
                  {formatQty(item.requested_qty)}
                </p>
              </div>

              <div className="rounded-xl bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Hash className="h-3.5 w-3.5" />
                  {t('orders.fields.availableQty')}
                </div>
                <p className="text-base font-semibold tabular-nums">
                  {formatQty(item.available_qty)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t bg-muted/20 px-5 py-3">
        <Package className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {t('orders.items.footer')}
        </span>
      </div>
    </div>
  );
}
