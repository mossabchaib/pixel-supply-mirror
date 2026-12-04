import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FormModal } from "@/components/shared/FormModal";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** "Delivery failed": the reason is REQUIRED. */
export function FailDeliveryModal({
  open,
  onOpenChange,
  busy,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  busy: boolean;
  onSubmit: (reason: string) => void;
}) {
  const { t } = useTranslation();
  const [reason, setReason] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setReason("");
      setTouched(false);
    }
  }, [open]);

  const invalid = reason.trim().length === 0;

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      busy={busy}
      title={t("driver.dialogs.fail.title")}
      description={t("driver.dialogs.fail.description")}
      onSubmit={() => {
        setTouched(true);
        if (!invalid) onSubmit(reason.trim());
      }}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="driver-fail-reason">{t("driver.dialogs.fail.reasonLabel")}</Label>
          <Textarea
            id="driver-fail-reason"
            rows={4}
            value={reason}
            disabled={busy}
            aria-required="true"
            aria-invalid={touched && invalid}
            placeholder={t("driver.dialogs.fail.reasonPlaceholder")}
            onChange={(e) => setReason(e.target.value)}
          />
          {touched && invalid && (
            <p className="text-sm text-destructive">{t("driver.validation.reasonRequired")}</p>
          )}
        </div>
      </div>
    </FormModal>
  );
}
