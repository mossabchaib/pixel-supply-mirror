import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { FormModal } from "@/components/shared/FormModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { errorMessage } from "../api/errors";
import { useSaveProduct, type InventoryRow } from "../api/useInventory";

/** Add (row = null) or edit a product together with its central-warehouse quantity. Mount it only while open. */
export function ProductFormModal({
  row,
  onClose,
}: {
  row: InventoryRow | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const save = useSaveProduct();
  const editing = row !== null;
  const [name, setName] = useState(row?.product.name ?? "");
  const [sku, setSku] = useState(row?.product.sku ?? "");
  const [unit, setUnit] = useState(row?.product.unit ?? t("warehouse.inventory.defaultUnit"));
  const [minLevel, setMinLevel] = useState(String(row?.product.min_stock_level ?? 0));
  const [quantity, setQuantity] = useState(String(row?.quantity ?? 0));
  const [active, setActive] = useState(row?.product.is_active ?? true);

  const submit = () => {
    const min = Number(minLevel);
    const qty = Number(quantity);
    const fail = (message: string) => {
      toast.error(message);
    };
    if (!name.trim() || !sku.trim() || !unit.trim())
      return fail(t("warehouse.inventory.requiredFields"));
    if (!Number.isFinite(min) || min < 0 || !Number.isFinite(qty) || qty < 0)
      return fail(t("warehouse.inventory.invalidNumbers"));
    if (row && qty < row.reserved)
      return fail(
        t("warehouse.inventory.belowReserved", {
          reserved: row.reserved,
        }),
      );
    save.mutate(
      {
        id: row?.product.id,
        stockId: row?.stockId ?? null,
        name: name.trim(),
        sku: sku.trim(),
        unit: unit.trim(),
        min_stock_level: min,
        quantity: qty,
        is_active: active,
      },
      {
        onSuccess: () => {
          toast.success(t("warehouse.inventory.saved"));
          onClose();
        },
        onError: (error) => toast.error(errorMessage(error, t)),
      },
    );
  };

  return (
    <FormModal
      open
      onOpenChange={(open) => !open && onClose()}
      title={editing ? t("warehouse.inventory.editProduct") : t("warehouse.inventory.addProduct")}
      description={t("warehouse.inventory.formHint")}
      onSubmit={submit}
      busy={save.isPending}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="p-name">{t("warehouse.inventory.name")}</Label>
          <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="p-sku">{t("warehouse.inventory.sku")}</Label>
          <Input id="p-sku" dir="ltr" value={sku} onChange={(e) => setSku(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="p-unit">{t("warehouse.inventory.unit")}</Label>
          <Input id="p-unit" value={unit} onChange={(e) => setUnit(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="p-qty">{t("warehouse.inventory.quantity")}</Label>
          <Input
            id="p-qty"
            type="number"
            min={0}
            step="any"
            dir="ltr"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          {row && row.reserved > 0 && (
            <p className="text-xs text-muted-foreground">
              {t("warehouse.inventory.reservedHint", {
                reserved: row.reserved,
              })}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="p-min">{t("warehouse.inventory.minLevel")}</Label>
          <Input
            id="p-min"
            type="number"
            min={0}
            step="any"
            dir="ltr"
            value={minLevel}
            onChange={(e) => setMinLevel(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 sm:col-span-2">
          <Switch id="p-active" checked={active} onCheckedChange={setActive} />
          <Label htmlFor="p-active">{t("warehouse.inventory.active")}</Label>
        </div>
      </div>
    </FormModal>
  );
}
