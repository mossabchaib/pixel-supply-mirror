
import { useState } from "react";
import { CheckCheck, PackageCheck, Save } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  purchasingErrorMessage,
  useCompletePurchase,
  useSavePurchaseProgress,
  type PurchaseLine,
} from "../api/usePurchaseMutations";
import type { PurchaseRequestDetails } from "../api/usePurchaseRequests";
import {
  lineTotal,
  normalizeAmountInput,
  parseAmount,
  round2,
  toAmount,
} from "../lib/amounts";
import { formatMoney, formatNumber } from "../lib/format";

type Draft = Record<string, { qty: string; price: string }>;
type FieldErrors = Record<string, { qty?: string; price?: string }>;

export function PurchaseItemsEditor({
  request,
  stock,
  canEdit,
}: {
  request: PurchaseRequestDetails;
  stock: Map<string, number> | undefined;
  canEdit: boolean;
}) {
  const { t } = useTranslation();
  const items = request.purchase_request_items;
  const editable =
    canEdit &&
    (request.status === "pending" || request.status === "in_progress");

  // Initialised once per request (the page keys this component by request id), so refetches never wipe typing.
  const [draft, setDraft] = useState<Draft>(() =>
    Object.fromEntries(
      items.map((item) => [
        item.id,
        {
          qty: String(item.purchased_qty > 0 ? item.purchased_qty : item.required_qty),
          price: item.unit_price !== null ? String(item.unit_price) : "",
        },
      ]),
    ),
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const save = useSavePurchaseProgress(request.id);
  const complete = useCompletePurchase(request.id);
  const busy = save.isPending || complete.isPending;

  const setField = (id: string, field: "qty" | "price", value: string) => {
    setDraft((current) => ({
      ...current,
      [id]: {
        qty: "",
        price: "",
        ...current[id],
        [field]: normalizeAmountInput(value),
      },
    }));
    setErrors((current) => ({
      ...current,
      [id]: { ...current[id], [field]: undefined },
    }));
  };

  /** Turns what was typed into lines to save; returns null (and shows field errors) when something is invalid. */
  const buildLines = (mode: "progress" | "complete"): PurchaseLine[] | null => {
    const nextErrors: FieldErrors = {};
    const lines: PurchaseLine[] = [];
    const invalidText = t("purchasing.errors.invalidNumber");
    const priceRequired = t("purchasing.errors.priceRequired");

    for (const item of items) {
      const qty = parseAmount(draft[item.id]?.qty ?? "");
      const price = parseAmount(draft[item.id]?.price ?? "");
      const rowErrors: { qty?: string; price?: string } = {};
      if (qty.invalid) rowErrors.qty = invalidText;
      if (price.invalid) rowErrors.price = invalidText;

      if (
        mode === "complete" &&
        !qty.invalid &&
        (qty.value ?? 0) > 0 &&
        price.value === null &&
        !price.invalid
      ) {
        rowErrors.price = priceRequired;
      }

      if (rowErrors.qty || rowErrors.price) nextErrors[item.id] = rowErrors;
      lines.push({
        id: item.id,
        product_id: item.product_id,
        purchased_qty: qty.value ?? 0,
        unit_price: price.value,
      });
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error(
        t("purchasing.errors.fixFields"),
      );
      return null;
    }

    if (mode === "complete" && !lines.some((line) => line.purchased_qty > 0)) {
      toast.error(
        t("purchasing.errors.noQuantity"),
      );
      return null;
    }

    return lines;
  };

  // One source of truth for every number on screen: the values typed in the inputs (local state), recomputed
  // on each render/keystroke. Empty or invalid input counts as 0. Read-only requests use the saved values.
  const rows = items.map((item) => {
    const qty = editable ? toAmount(draft[item.id]?.qty) : item.purchased_qty;
    const price = editable
      ? toAmount(draft[item.id]?.price)
      : (item.unit_price ?? 0);

    return { item, qty, price, total: lineTotal(qty, price) };
  });

  const grandTotal = round2(rows.reduce((sum, row) => sum + row.total, 0));

  const onSave = () => {
    const lines = buildLines("progress");
    if (!lines) return;

    save.mutate(lines, {
      onSuccess: () =>
        toast.success(
          t("purchasing.saved"),
        ),
      onError: (error) => toast.error(purchasingErrorMessage(error, t)),
    });
  };

  const onOpenConfirm = () => {
    if (buildLines("complete")) setConfirmOpen(true);
  };

  const onComplete = () => {
    const lines = buildLines("complete");
    if (!lines) return;

    complete.mutate(lines, {
      onSuccess: () => {
        setConfirmOpen(false);
        toast.success(
          t("purchasing.completed"),
        );
      },
      onError: (error) => {
        setConfirmOpen(false);
        toast.error(purchasingErrorMessage(error, t));
      },
    });
  };

  const shortCount = rows.filter(
    (row) => row.qty < row.item.required_qty,
  ).length;

  const confirmRows = rows.filter((row) => row.qty > 0);

  return (
    <section className="space-y-5">
      {/* Summary */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">
            {t("purchasing.items.count")}
          </p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {items.length}
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">
            {t("purchasing.items.grandTotal")}
          </p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-primary">
            {formatMoney(grandTotal)}
          </p>
        </div>
      </div>

      {/* Items Table */}
      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
          <div>
            <h3 className="text-sm font-semibold">
              {t("purchasing.items.heading")}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {editable
                ? t("purchasing.items.editHint")
                : t("purchasing.items.viewHint")}
            </p>
          </div>

          {editable && (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {t("purchasing.items.editable")}
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="min-w-[200px] px-5">
                  {t("purchasing.items.product")}
                </TableHead>

                <TableHead className="min-w-[125px] text-center">
                  {t("purchasing.items.required")}
                </TableHead>

                <TableHead className="min-w-[125px] text-center">
                  {t("purchasing.items.stock")}
                </TableHead>

                <TableHead className="min-w-[155px] text-center">
                  {t("purchasing.items.purchased")}
                </TableHead>

                <TableHead className="min-w-[155px] text-center">
                  {t("purchasing.items.unitPrice")}
                </TableHead>

                <TableHead className="min-w-[140px] px-5 text-end">
                  {t("purchasing.items.total")}
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.map(({ item, qty, price, total }) => {
                const unit = item.products?.unit ?? "";

                return (
                  <TableRow
                    key={item.id}
                    className="transition-colors hover:bg-muted/20"
                  >
                    {/* Product */}
                    <TableCell className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <PackageCheck className="size-5" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {item.products?.name ?? "—"}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.products?.sku}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Required */}
                    <TableCell className="text-center">
                      <div className="inline-flex flex-col items-center gap-1">
                        <span className="text-sm font-semibold tabular-nums">
                          {formatNumber(item.required_qty)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {unit}
                        </span>
                      </div>
                    </TableCell>

                    {/* Current Stock */}
                    <TableCell className="text-center">
                      <div className="inline-flex flex-col items-center gap-1">
                        <span className="text-sm font-medium tabular-nums">
                          {stock
                            ? formatNumber(
                                stock.get(item.product_id) ?? 0,
                              )
                            : "—"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {unit}
                        </span>
                      </div>
                    </TableCell>

                    {/* Purchased Quantity */}
                    <TableCell>
                      {editable ? (
                        <div className="mx-auto max-w-[125px] space-y-1.5">
                          <Input
                            dir="ltr"
                            type="text"
                            inputMode="decimal"
                            autoComplete="off"
                            className="h-10 rounded-xl text-center font-medium tabular-nums"
                            aria-label={t("purchasing.items.purchased")}
                            placeholder={String(item.required_qty)}
                            value={draft[item.id]?.qty ?? ""}
                            onChange={(e) =>
                              setField(item.id, "qty", e.target.value)
                            }
                          />

                          {errors[item.id]?.qty && (
                            <p className="text-center text-xs text-destructive">
                              {errors[item.id]?.qty}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="text-center">
                          <span className="text-sm font-semibold tabular-nums">
                            {formatNumber(item.purchased_qty)}
                          </span>
                          <span className="ms-1 text-xs text-muted-foreground">
                            {unit}
                          </span>
                        </div>
                      )}

                      {qty > 0 && qty < item.required_qty && (
                        <p className="mt-1 text-center text-xs font-medium text-destructive">
                          {t("purchasing.items.short")}
                        </p>
                      )}
                    </TableCell>

                    {/* Unit Price */}
                    <TableCell>
                      {editable ? (
                        <div className="mx-auto max-w-[125px] space-y-1.5">
                          <Input
                            dir="ltr"
                            type="text"
                            inputMode="decimal"
                            autoComplete="off"
                            className="h-10 rounded-xl text-center font-medium tabular-nums"
                            aria-label={t("purchasing.items.unitPrice")}
                            value={draft[item.id]?.price ?? ""}
                            onChange={(e) =>
                              setField(item.id, "price", e.target.value)
                            }
                          />

                          {errors[item.id]?.price && (
                            <p className="text-center text-xs text-destructive">
                              {errors[item.id]?.price}
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-center text-sm font-medium tabular-nums">
                          {formatMoney(item.unit_price)}
                        </p>
                      )}
                    </TableCell>

                    {/* Line Total */}
                    <TableCell className="px-5 text-end">
                      <span
                        className="text-sm font-bold tabular-nums"
                        data-testid={`line-total-${item.id}`}
                      >
                        {formatMoney(total)}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>

            <TableFooter>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableCell colSpan={5} className="px-5 py-4">
                  <span className="text-sm font-semibold">
                    {t("purchasing.items.grandTotal")}
                  </span>
                </TableCell>

                <TableCell className="px-5 text-end">
                  <span
                    className="text-base font-bold tabular-nums text-primary"
                    data-testid="grand-total"
                  >
                    {formatMoney(grandTotal)}
                  </span>
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </div>

      {/* Actions */}
      {editable && (
        <div className="flex flex-col-reverse gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted-foreground">
            {t("purchasing.actionsHint")}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="h-10 flex-1 gap-2 rounded-xl sm:flex-none"
              disabled={busy}
              onClick={onSave}
            >
              <Save className="size-4" />
              {save.isPending
                ? t("common.saving")
                : t("purchasing.saveProgress")}
            </Button>

            <Button
              className="h-10 flex-1 gap-2 rounded-xl sm:flex-none"
              disabled={busy}
              onClick={onOpenConfirm}
            >
              <CheckCheck className="size-4" />
              {t("purchasing.complete")}
            </Button>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onOpenChange={(open) => !complete.isPending && setConfirmOpen(open)}
      >
        <DialogContent dir="rtl" className="max-w-lg gap-0 overflow-hidden rounded-2xl p-0">
          <div className="border-b bg-muted/30 p-6">
            <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CheckCheck className="size-5" />
            </div>

            <DialogTitle className="text-lg font-bold">
              {t("purchasing.confirm.title")}
            </DialogTitle>

            <DialogDescription className="mt-2 leading-6">
              {t("purchasing.confirm.body")}
            </DialogDescription>
          </div>

          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">
                {t("purchasing.confirm.listTitle")}
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                {confirmRows.length}
              </span>
            </div>

            <div className="max-h-52 space-y-2 overflow-y-auto">
              {confirmRows.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-xl border bg-card p-3"
                >
                  <span className="min-w-0 truncate text-sm font-medium">
                    {item.products?.name}
                  </span>

                  <span className="shrink-0 rounded-lg bg-primary/10 px-2.5 py-1.5 text-sm font-semibold tabular-nums text-primary">
                    +{formatNumber(qty)} {item.products?.unit}
                  </span>
                </div>
              ))}
            </div>

            {shortCount > 0 && (
              <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-3">
                <p className="text-sm font-medium leading-6 text-destructive">
                  {t("purchasing.confirm.short", {
                    count: shortCount,
                  })}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between rounded-xl bg-muted/50 p-4">
              <span className="text-sm font-medium">
                {t("purchasing.items.grandTotal")}
              </span>

              <span className="text-lg font-bold tabular-nums text-primary">
                {formatMoney(grandTotal)}
              </span>
            </div>
          </div>

          <DialogFooter className="border-t bg-muted/20 p-4 sm:justify-start">
            <Button
              variant="outline"
              className="rounded-xl"
              disabled={complete.isPending}
              onClick={() => setConfirmOpen(false)}
            >
              {t("common.cancel")}
            </Button>

            <Button
              className="rounded-xl"
              disabled={complete.isPending}
              onClick={onComplete}
            >
              {complete.isPending
                ? t("common.saving")
                : t("purchasing.confirm.action")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Read Only */}
      {!editable && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-muted/30 p-4">
          <StatusBadge status={request.status} />
          <p className="text-sm text-muted-foreground">
            {t("purchasing.readOnly")}
          </p>
        </div>
      )}
    </section>
  );
}
