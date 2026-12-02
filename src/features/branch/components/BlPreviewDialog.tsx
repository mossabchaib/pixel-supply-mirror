import { useRef } from "react";
import { Printer } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DeliveryRow } from "../api/useDeliveries";
import { printElement } from "../hooks/printElement";
import { BlDocument } from "./BlDocument";

export function BlPreviewDialog({
  note,
  onClose,
}: {
  note: DeliveryRow | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <Dialog open={note !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogTitle>{t("branch.bl.preview")}</DialogTitle>
        <DialogDescription>{note?.bl_number}</DialogDescription>
        {note && (
          <div className="rounded-lg border">
            <BlDocument ref={ref} note={note} />
          </div>
        )}
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            {t("common.close")}
          </Button>
          <Button
            className="gap-2"
            onClick={() => ref.current && note && printElement(ref.current, note.bl_number)}
          >
            <Printer className="size-4" />
            {t("branch.bl.print")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
