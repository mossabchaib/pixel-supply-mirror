import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Check, ClipboardCheck, ShoppingCart, X } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { FormModal } from "@/components/shared/FormModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { errorMessage } from "../api/errors";
import {
  checkItems,
  useApproveOrder,
  useCreatePurchaseRequest,
  useRejectOrder,
  useStartReview,
  type IncomingOrder,
} from "../api/useIncomingOrders";
import { formatDate, formatNumber } from "./format";

type Dialog = "reject" | "purchase" | null;

export function OrderReviewCard({
  order,
  available,
}: {
  order: IncomingOrder;
  available: Map<string, number>;
}) {
  const { t } = useTranslation();
  const [dialog, setDialog] = useState<Dialog>(null);
  const [text, setText] = useState("");
  const startReview = useStartReview();
  const approve = useApproveOrder();
  const reject = useRejectOrder();
  const purchase = useCreatePurchaseRequest();

  const checks = checkItems(order, available);
  const missing = checks.filter((c) => c.missing > 0);
  const allAvailable = missing.length === 0;
  const reviewing = order.status === "under_review";
  const busy = startReview.isPending || approve.isPending || reject.isPending || purchase.isPending;

  const close = () => {
    setDialog(null);
    setText("");
  };
  const onError = (error: unknown) => toast.error(errorMessage(error, t));

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0">
        <div className="space-y-1">
          <Link
            to="/orders/$id"
            params={{ id: order.id }}
            className="font-semibold text-primary hover:underline"
            dir="ltr"
          >
            {order.order_number}
          </Link>
          <p className="text-sm text-muted-foreground">
            {order.branches?.name ?? "—"} · {formatDate(order.created_at)}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("warehouse.orders.createdBy", {
              name: order.creator?.full_name || "—",
            })}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </CardHeader>
      <CardContent className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-start">{t("warehouse.orders.product")}</TableHead>
              <TableHead className="text-start">{t("warehouse.orders.requested")}</TableHead>
              <TableHead className="text-start">{t("warehouse.orders.available")}</TableHead>
              <TableHead className="text-start">{t("warehouse.orders.availability")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {checks.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.name}</TableCell>
                <TableCell>
                  {formatNumber(c.requested)} {c.unit}
                </TableCell>
                <TableCell>
                  {formatNumber(c.available)} {c.unit}
                </TableCell>
                <TableCell>
                  {c.missing > 0 ? (
                    <Badge variant="destructive">
                      {t("warehouse.orders.missing", {
                        qty: formatNumber(c.missing),
                      })}
                    </Badge>
                  ) : (
                    <Badge variant="outline">{t("warehouse.orders.enough")}</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {order.notes && (
          <p className="whitespace-pre-line rounded-md bg-muted p-3 text-sm text-muted-foreground">
            {order.notes}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {!reviewing ? (
            <Button
              className="gap-2"
              disabled={busy}
              onClick={() =>
                startReview.mutate(order, {
                  onSuccess: () => toast.success(t("warehouse.orders.reviewStarted")),
                  onError,
                })
              }
            >
              <ClipboardCheck /> {t("warehouse.orders.startReview")}
            </Button>
          ) : allAvailable ? (
            <Button
              className="gap-2"
              disabled={busy}
              onClick={() =>
                approve.mutate(order, {
                  onSuccess: () => toast.success(t("warehouse.orders.approved")),
                  onError,
                })
              }
            >
              <Check /> {t("warehouse.orders.approve")}
            </Button>
          ) : (
            <Button className="gap-2" disabled={busy} onClick={() => setDialog("purchase")}>
              <ShoppingCart /> {t("warehouse.orders.createPurchase")}
            </Button>
          )}
          <Button
            variant="outline"
            className="gap-2 text-destructive"
            disabled={busy}
            onClick={() => setDialog("reject")}
          >
            <X /> {t("warehouse.orders.reject")}
          </Button>
        </div>
      </CardContent>

      {dialog === "reject" && (
        <FormModal
          open
          onOpenChange={(open) => !open && close()}
          title={t("warehouse.orders.rejectTitle", {
            number: order.order_number,
          })}
          description={t("warehouse.orders.rejectHint")}
          busy={reject.isPending}
          onSubmit={() => {
            if (!text.trim()) return void toast.error(t("warehouse.errors.reasonRequired"));
            reject.mutate(
              { order, reason: text },
              {
                onSuccess: () => {
                  toast.success(t("warehouse.orders.rejected"));
                  close();
                },
                onError,
              },
            );
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="reject-reason">{t("warehouse.orders.reason")}</Label>
            <Textarea
              id="reject-reason"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              autoFocus
            />
          </div>
        </FormModal>
      )}

      {dialog === "purchase" && (
        <FormModal
          open
          onOpenChange={(open) => !open && close()}
          title={t("warehouse.orders.purchaseTitle", {
            number: order.order_number,
          })}
          description={t("warehouse.orders.purchaseHint")}
          busy={purchase.isPending}
          onSubmit={() =>
            purchase.mutate(
              { order, notes: text },
              {
                onSuccess: () => {
                  toast.success(t("warehouse.orders.purchaseCreated"));
                  close();
                },
                onError,
              },
            )
          }
        >
          <ul className="space-y-1 text-sm">
            {missing.map((m) => (
              <li key={m.id} className="flex justify-between rounded-md bg-muted px-3 py-2">
                <span>{m.name}</span>
                <span className="font-medium">
                  {formatNumber(m.missing)} {m.unit}
                </span>
              </li>
            ))}
          </ul>
          <div className="grid gap-2">
            <Label htmlFor="purchase-notes">{t("warehouse.orders.purchaseNotes")}</Label>
            <Textarea
              id="purchase-notes"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
            />
          </div>
        </FormModal>
      )}
    </Card>
  );
}
