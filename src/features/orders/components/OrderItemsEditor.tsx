
import { Plus, Trash2, Package, Hash } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { OrderItemInput } from '../api/useOrders';

export type EditorProduct = {
  id: string;
  name: string;
  sku: string;
  unit: string;
};

export type DraftItem = {
  key: string;
  productId: string;
  quantity: string;
};

let counter = 0;

export function newDraftItem(productId = '', quantity = ''): DraftItem {
  counter += 1;
  return { key: `row-${counter}`, productId, quantity };
}

type T = ReturnType<typeof useTranslation>['t'];

/** Returns an Arabic error message, or null when the items are valid. */
export function validateDraftItems(items: DraftItem[], t: T): string | null {
  if (items.length === 0)
    return t('orders.validation.noItems');

  if (items.some((item) => !item.productId))
    return t('orders.validation.noProduct');

  if (items.some((item) => !(Number(item.quantity) > 0)))
    return t('orders.validation.badQty');

  if (new Set(items.map((item) => item.productId)).size !== items.length)
    return t('orders.validation.duplicate');

  return null;
}

export function toItemInputs(items: DraftItem[]): OrderItemInput[] {
  return items.map((item) => ({
    product_id: item.productId,
    requested_qty: Number(item.quantity),
  }));
}

/** Dynamic list of order lines. A product can appear only once (UNIQUE(order_id, product_id)). */
export function OrderItemsEditor({
  items,
  onChange,
  products,
  error,
}: {
  items: DraftItem[];
  onChange: (items: DraftItem[]) => void;
  products: EditorProduct[];
  error?: string | null;
}) {
  const { t } = useTranslation();

  const used = new Set(items.map((item) => item.productId).filter(Boolean));
  const canAdd = products.some((product) => !used.has(product.id));

  const update = (key: string, patch: Partial<DraftItem>) =>
    onChange(
      items.map((item) =>
        item.key === key ? { ...item, ...patch } : item
      )
    );

  return (
    <div className="space-y-4">
      {/* Section heading */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Package className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">
              {t('orders.editor.title')}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t('orders.editor.subtitle')}
            </p>
          </div>
        </div>

        <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
          {items.length}
        </span>
      </div>

      {/* Items */}
      {items.length > 0 ? (
        <div className="space-y-3">
          {items.map((item, index) => {
            const product = products.find(
              (p) => p.id === item.productId
            );

            return (
              <div
                key={item.key}
                className="group rounded-2xl border bg-card p-4 transition-colors hover:border-primary/20"
              >
                {/* Item header */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-xs font-semibold tabular-nums text-muted-foreground">
                      {index + 1}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {t('orders.editor.itemNumber', { number: index + 1 })}
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    title={t('orders.editor.removeItem')}
                    aria-label={t('orders.editor.removeItem')}
                    onClick={() =>
                      onChange(items.filter((i) => i.key !== item.key))
                    }
                    className="h-8 w-8 rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                {/* Fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_180px]">
                  <div className="min-w-0 space-y-2">
                    <Label className="text-xs text-muted-foreground">
                      {t('orders.fields.product')}
                    </Label>

                    <Select
                      value={item.productId}
                      onValueChange={(value) =>
                        update(item.key, { productId: value })
                      }
                    >
                      <SelectTrigger className="h-11 rounded-xl bg-background">
                        <SelectValue
                          placeholder={t('orders.editor.productPlaceholder')}
                        />
                      </SelectTrigger>

                      <SelectContent>
                        {products
                          .filter(
                            (p) =>
                              p.id === item.productId || !used.has(p.id)
                          )
                          .map((p) => (
                            <SelectItem key={p.id} value={p.id}>
                              {p.name} ({p.sku})
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">
                      {t('orders.fields.quantity')}
                    </Label>

                    <div className="relative">
                      <Hash className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                      <Input
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        value={item.quantity}
                        onChange={(e) =>
                          update(item.key, {
                            quantity: e.target.value,
                          })
                        }
                        className="h-11 rounded-xl ps-9 pe-3"
                      />
                    </div>

                    {product?.unit && (
                      <p className="text-xs text-muted-foreground">
                        {product.unit}
                      </p>
                    )}
                  </div>
                </div>

                {/* Selected product info */}
                {product && (
                  <div className="mt-3 flex items-center gap-2 border-t pt-3">
                    <Package className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {product.sku}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/20 px-4 py-8 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <Package className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium">
            {t('orders.editor.empty')}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t('orders.editor.emptyHint')}
          </p>
        </div>
      )}

      {/* Validation error */}
      {error && (
        <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Add item */}
      <Button
        type="button"
        variant="outline"
        disabled={!canAdd}
        onClick={() => onChange([...items, newDraftItem()])}
        className="h-11 w-full gap-2 rounded-xl border-dashed hover:border-primary/40 hover:bg-primary/5 sm:w-auto sm:px-5"
      >
        <Plus className="h-4 w-4" />
        {t('orders.editor.addItem')}
      </Button>
    </div>
  );
}
