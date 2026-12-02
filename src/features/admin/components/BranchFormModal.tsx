import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FormModal } from "@/components/shared/FormModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Branch, BranchInput } from "../api/useBranches";

export function BranchFormModal({
  open,
  onOpenChange,
  branch,
  busy,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  branch: Branch | null;
  busy: boolean;
  onSubmit: (values: BranchInput) => void;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [active, setActive] = useState(true);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(branch?.name ?? "");
    setAddress(branch?.address ?? "");
    setPhone(branch?.phone ?? "");
    setActive(branch?.is_active ?? true);
    setTouched(false);
  }, [open, branch]);

  const nameMissing = touched && !name.trim();

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      busy={busy}
      title={
        branch
          ? t("admin.branches.edit")
          : t("admin.branches.add")
      }
      onSubmit={() => {
        setTouched(true);
        if (!name.trim()) return;
        onSubmit({
          name: name.trim(),
          address: address.trim() || null,
          phone: phone.trim() || null,
          is_active: active,
        });
      }}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="branch-name">
            {t("admin.branches.fields.name")}
          </Label>
          <Input
            id="branch-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={nameMissing}
          />
          {nameMissing && (
            <p className="text-sm text-destructive">
              {t("admin.common.required")}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="branch-address">
            {t("admin.branches.fields.address")}
          </Label>
          <Input id="branch-address" value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="branch-phone">{t("common.phone")}</Label>
          <Input
            id="branch-phone"
            type="tel"
            dir="ltr"
            className="text-start"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="branch-active">{t("admin.common.active")}</Label>
          <Switch id="branch-active" checked={active} onCheckedChange={setActive} />
        </div>
      </div>
    </FormModal>
  );
}
