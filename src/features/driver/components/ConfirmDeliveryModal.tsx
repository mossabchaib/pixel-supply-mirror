import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FormModal } from "@/components/shared/FormModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** "Confirm delivery": receiver name REQUIRED, notes optional. */
export function ConfirmDeliveryModal({
  open,
  onOpenChange,
  busy,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  busy: boolean;
  onSubmit: (values: { receiver: string; note: string }) => void;
}) {
  const { t } = useTranslation();
  const [receiver, setReceiver] = useState("");
  const [note, setNote] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setReceiver("");
      setNote("");
      setTouched(false);
    }
  }, [open]);

  const invalid = receiver.trim().length === 0;

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      busy={busy}
      title={t("driver.dialogs.confirm.title")}
      description={t("driver.dialogs.confirm.description")}
      onSubmit={() => {
        setTouched(true);
        if (!invalid) onSubmit({ receiver: receiver.trim(), note: note.trim() });
      }}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="driver-receiver">{t("driver.dialogs.confirm.receiverLabel")}</Label>
          <Input
            id="driver-receiver"
            value={receiver}
            disabled={busy}
            autoComplete="off"
            aria-required="true"
            aria-invalid={touched && invalid}
            placeholder={t("driver.dialogs.confirm.receiverPlaceholder")}
            onChange={(e) => setReceiver(e.target.value)}
          />
          {touched && invalid && (
            <p className="text-sm text-destructive">{t("driver.validation.receiverRequired")}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="driver-note">{t("driver.dialogs.confirm.noteLabel")}</Label>
          <Textarea
            id="driver-note"
            rows={3}
            value={note}
            disabled={busy}
            placeholder={t("driver.dialogs.confirm.notePlaceholder")}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </div>
    </FormModal>
  );
}
