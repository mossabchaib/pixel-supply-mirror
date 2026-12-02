import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { FilePlus2, PackageCheck } from "lucide-react";
import { FormModal } from "@/components/shared/FormModal";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { errorMessage } from "../api/errors";
import {
  purchaseDone,
  useCreateDeliveryNote,
  useStartPreparing,
  type PrepareOrder,
} from "../api/useDeliveryNotes";
import { formatDate, formatNumber } from "./format";

/** Orders that still need preparation / a delivery note. Start preparing, then create the BL. */
export function PrepareOrdersSection({ orders }: { orders: PrepareOrder[] }) {
  const { t } = useTranslation();
  const start = useStartPreparing();
  const create = useCreateDeliveryNote();
  const [target, setTarget] = useState<PrepareOrder | null>(null);
  const onError = (error: unknown) => toast.error(errorMessage(error, t));

  return (
    <Card>
      <CardContent className="space-y-3 pt-6">
        {orders.map((order) => {
          const waitingPurchase = order.status === "awaiting_purchase" && !purchaseDone(order);
          return (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border p-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <Link
                    to="/orders/$id"
                    params={{ id: order.id }}
                    className="font-semibold text-primary hover:underline"
                    dir="ltr"
                  >
                    {order.order_number}
                  </Link>
                  <StatusBadge status={order.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  {order.branches?.name ?? "—"} · {formatDate(order.created_at)} ·{" "}
                  {t("warehouse.delivery.itemsCount", {
                    count: order.order_items.length,
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("warehouse.orders.createdBy", {
                    name: order.creator?.full_name || "—",
                  })}
                </p>
                {order.status === "ready_for_delivery" && (
                  <p className="text-xs text-muted-foreground">
                    {t("warehouse.delivery.noteMissing")}
                  </p>
                )}
                {waitingPurchase && (
                  <p className="text-xs text-muted-foreground">
                    {t("warehouse.delivery.waitingPurchase")}
                  </p>
                )}
              </div>
              {order.status === "preparing" || order.status === "ready_for_delivery" ? (
                <Button
                  className="gap-2"
                  disabled={create.isPending}
                  onClick={() => setTarget(order)}
                >
                  <FilePlus2 /> {t("warehouse.delivery.create")}
                </Button>
              ) : (
                <Button
                  className="gap-2"
                  variant="outline"
                  disabled={waitingPurchase || start.isPending}
                  onClick={() =>
                    start.mutate(order, {
                      onSuccess: () => toast.success(t("warehouse.delivery.preparing")),
                      onError,
                    })
                  }
                >
                  <PackageCheck /> {t("warehouse.delivery.startPreparing")}
                </Button>
              )}
            </div>
          );
        })}
      </CardContent>

      {target && (
        <FormModal
          open
          onOpenChange={(open) => !open && setTarget(null)}
          title={t("warehouse.delivery.createTitle", {
            number: target.order_number,
          })}
          description={t("warehouse.delivery.createHint")}
          busy={create.isPending}
          onSubmit={() =>
            create.mutate(target, {
              onSuccess: () => {
                toast.success(t("warehouse.delivery.created"));
                setTarget(null);
              },
              onError,
            })
          }
        >
          <ul className="space-y-1 text-sm">
            {target.order_items.map((item) => (
              <li key={item.id} className="flex justify-between rounded-md bg-muted px-3 py-2">
                <span>{item.products?.name ?? "—"}</span>
                <span className="font-medium">
                  {formatNumber(item.requested_qty)} {item.products?.unit}
                </span>
              </li>
            ))}
          </ul>
        </FormModal>
      )}
    </Card>
  );
}
