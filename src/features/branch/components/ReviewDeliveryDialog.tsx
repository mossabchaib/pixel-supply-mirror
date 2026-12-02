import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  branchErrorMessage,
  useApproveDelivery,
  useDrivers,
  type DeliveryRow,
} from "../api/useDeliveries";
import { BlDocument } from "./BlDocument";

export function ReviewDeliveryDialog({
  note,
  onClose,
}: {
  note: DeliveryRow | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [driverId, setDriverId] = useState("");
  const drivers = useDrivers(note !== null);
  const approve = useApproveDelivery();

  const close = () => {
    if (approve.isPending) return;
    setDriverId("");
    onClose();
  };

  const submit = () => {
    if (!note || !driverId) return;
    approve.mutate(
      { id: note.id, driverId },
      {
        onSuccess: () => {
          toast.success(t("branch.approved"));
          setDriverId("");
          onClose();
        },
        onError: (error) => toast.error(branchErrorMessage(error, t)),
      },
    );
  };

  return (
    <Dialog open={note !== null} onOpenChange={(open) => !open && close()}>
      <DialogContent dir="rtl" className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogTitle>{t("branch.review.title")}</DialogTitle>
        <DialogDescription>{t("branch.review.body")}</DialogDescription>

        {note && (
          <div className="rounded-lg border">
            <BlDocument note={note} />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="driver">{t("branch.review.driver")}</Label>
          <Select
            value={driverId}
            onValueChange={setDriverId}
            disabled={drivers.isLoading || !drivers.data?.length}
          >
            <SelectTrigger id="driver">
              <SelectValue
                placeholder={
                  drivers.isLoading ? t("common.loading") : t("branch.review.chooseDriver")
                }
              />
            </SelectTrigger>
            <SelectContent>
              {drivers.data?.map((driver) => (
                <SelectItem key={driver.id} value={driver.id}>
                  {driver.full_name || driver.phone || driver.id.slice(0, 8)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {drivers.isError && (
            <p className="text-sm text-destructive">
              {t("branch.review.driversError")}{" "}
              <button type="button" className="underline" onClick={() => void drivers.refetch()}>
                {t("common.retry")}
              </button>
            </p>
          )}
          {drivers.isSuccess && drivers.data.length === 0 && (
            <p className="text-sm text-muted-foreground">{t("branch.review.noDrivers")}</p>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" disabled={approve.isPending} onClick={close}>
            {t("common.cancel")}
          </Button>
          <Button disabled={!driverId || approve.isPending} onClick={submit}>
            {approve.isPending ? t("common.saving") : t("branch.review.approve")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
