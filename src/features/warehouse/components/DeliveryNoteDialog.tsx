import { useTranslation } from "react-i18next";
import { Printer } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { OrderTimeline } from "@/components/shared/OrderTimeline";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Status } from "@/components/shared/status";
import type { DeliveryNote } from "../api/useDeliveryNotes";
import { formatDateTime, formatNumber } from "./format";
import { printDeliveryNote } from "./printDeliveryNote";

const flow = [
  "pending",
  "approved",
  "assigned",
  "in_transit",
  "delivered",
] as const satisfies readonly Status[];

/** Delivery note details: items, current status tracking and a print button. */
export function DeliveryNoteDialog({ note, onClose }: { note: DeliveryNote; onClose: () => void }) {
  const { t } = useTranslation();
  const failed = note.status === "failed";
  const currentIndex = failed ? 0 : flow.indexOf(note.status as (typeof flow)[number]);
  const steps: Status[] = failed ? ["pending", "failed"] : [...flow];
  const dateFor = (status: Status) =>
    status === "pending"
      ? formatDateTime(note.created_at)
      : status === "delivered" && note.delivered_at
        ? formatDateTime(note.delivered_at)
        : "—";
  const events = steps.map((status, index) => ({
    status,
    date: dateFor(status),
    completed: failed ? true : index <= currentIndex,
  }));

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto">
        <DialogTitle className="flex items-center gap-3">
          <span dir="ltr">{note.bl_number}</span>
          <StatusBadge status={note.status} />
        </DialogTitle>
        <DialogDescription>
          {t("warehouse.delivery.forOrder", {
            number: note.orders?.order_number ?? "—",
            branch: note.orders?.branches?.name ?? "—",
          })}
        </DialogDescription>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-start">{t("warehouse.orders.product")}</TableHead>
              <TableHead className="text-start">{t("warehouse.delivery.qty")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(note.orders?.order_items ?? []).map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.products?.name ?? "—"}</TableCell>
                <TableCell>
                  {formatNumber(item.requested_qty)} {item.products?.unit}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <dl className="grid gap-2 text-sm sm:grid-cols-2">
          {[
            [t("warehouse.delivery.createdBy"), note.creator?.full_name],
            [t("warehouse.delivery.branchManager"), note.manager?.full_name],
            [t("warehouse.delivery.driver"), note.driver?.full_name],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="text-muted-foreground">{label}:</dt>
              <dd className="font-medium">{value || "—"}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">{t("warehouse.delivery.tracking")}</h3>
          <OrderTimeline events={events} />
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            {t("common.close")}
          </Button>
          <Button className="gap-2" onClick={() => printDeliveryNote(note, t)}>
            <Printer /> {t("warehouse.delivery.print.button")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
