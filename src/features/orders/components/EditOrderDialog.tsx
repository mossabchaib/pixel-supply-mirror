
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { FileEdit, MessageSquareText, Package, ClipboardList } from "lucide-react";
import { FormModal } from "@/components/shared/FormModal";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useActiveProducts,
  useUpdateDraftOrder,
  type OrderDetails,
  type OrderItemDetails,
} from "../api/useOrders";
import { errorText } from "../lib/errors";
import {
  newDraftItem,
  OrderItemsEditor,
  toItemInputs,
  validateDraftItems,
  type DraftItem,
  type EditorProduct,
} from "./OrderItemsEditor";

/** Edit the notes and items of a draft order. Mount it only while open. */
export function EditOrderDialog({
  order,
  items,
  onClose,
}: {
  order: OrderDetails;
  items: OrderItemDetails[];
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const products = useActiveProducts();
  const update = useUpdateDraftOrder();

  const [notes, setNotes] = useState(order.notes ?? "");
  const [rows, setRows] = useState<DraftItem[]>(() =>
    items.map((item) =>
      newDraftItem(item.product_id, String(item.requested_qty))
    )
  );
  const [error, setError] = useState<string | null>(null);

  // Active products plus products already on the order.
  const options = useMemo<EditorProduct[]>(() => {
    const map = new Map<string, EditorProduct>();

    for (const item of items) {
      if (item.product) {
        map.set(item.product_id, {
          id: item.product_id,
          ...item.product,
        });
      }
    }

    for (const product of products.data ?? []) {
      map.set(product.id, product);
    }

    return [...map.values()];
  }, [items, products.data]);

  const submit = async () => {
    const message = validateDraftItems(rows, t);
    setError(message);

    if (message) return;

    try {
      await update.mutateAsync({
        id: order.id,
        notes: notes.trim() || null,
        items: toItemInputs(rows),
      });

      toast.success(
        t("orders.toast.updated")
      );

      onClose();
    } catch (e) {
      toast.error(
        errorText(
          t,
          e,
          t("orders.toast.updateFailed")
        )
      );
    }
  };

  return (
    <FormModal
      open
      onOpenChange={(open) => !open && onClose()}
      title={t("orders.edit.title")}
      description={t("orders.edit.description")}
      onSubmit={submit}
      busy={update.isPending}
    >
      <div dir="rtl" className="max-h-[70vh] space-y-6 overflow-y-auto px-1 pb-2">

        {/* Notes Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
              <MessageSquareText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                {t("orders.edit.notesTitle")}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t("orders.edit.notesHint")}
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-3">
            <Label htmlFor="edit-order-notes" className="sr-only">
              {t("orders.fields.notes")}
            </Label>
            <Textarea
              id="edit-order-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("orders.edit.notesPlaceholder")}
              className="min-h-24 resize-y border-0 bg-transparent shadow-none focus-visible:ring-0"
            />
          </div>
        </section>

        {/* Products Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Package className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                {t("orders.edit.itemsTitle")}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t("orders.edit.itemsHint")}
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-3 sm:p-4">
            <OrderItemsEditor
              items={rows}
              onChange={setRows}
              products={options}
              error={error}
            />
          </div>
        </section>

        {/* Footer Information */}
        <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-4 py-3">
          <ClipboardList className="h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs leading-5 text-muted-foreground">
            {t("orders.edit.footerNote")}
          </p>
        </div>
      </div>
    </FormModal>
  );
}
