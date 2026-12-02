
import { useState } from "react";
import { Link, getRouteApi } from "@tanstack/react-router";
import {
  ArrowRight,
  CircleAlert,
  SearchX,
  XCircle,
  CalendarDays,
  Building2,
  ClipboardList,
  FileText,
  Package,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useViewer } from "@/features/auth/hooks/useViewer";
import {
  purchasingErrorMessage,
  useCancelPurchase,
} from "../api/usePurchaseMutations";
import {
  useCentralStock,
  usePurchaseRequest,
} from "../api/usePurchaseRequests";
import { PurchaseItemsEditor } from "../components/PurchaseItemsEditor";
import { formatDate } from "../lib/format";

const route = getRouteApi("/_authenticated/purchasing/requests/$id");

export function RequestDetailsPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const { id } = route.useParams();
  const {
    data: request,
    isLoading,
    isError,
    refetch,
  } = usePurchaseRequest(id);

  const productIds =
    request?.purchase_request_items.map((item) => item.product_id) ?? [];

  const { data: stock } = useCentralStock(productIds);
  const cancel = useCancelPurchase(id);
  const [cancelOpen, setCancelOpen] = useState(false);

  const title = t("nav.purchaseDetails");

  const back = (
    <Button asChild variant="outline" className="h-10 gap-2 rounded-xl">
      <Link to="/purchasing/requests">
        <ArrowRight className="size-4 ltr:rotate-180" />
        {t("purchasing.back")}
      </Link>
    </Button>
  );

  if (isLoading) return <LoadingSkeleton />;

  if (isError) {
    return (
      <>
        <PageHeader title={title} actions={back} />
        <section className="page-content">
          <EmptyState
            icon={CircleAlert}
            title={t("common.error")}
            action={
              <Button
                variant="outline"
                onClick={() => void refetch()}
                className="rounded-xl"
              >
                {t("common.retry")}
              </Button>
            }
          />
        </section>
      </>
    );
  }

  if (!request) {
    return (
      <>
        <PageHeader title={title} actions={back} />
        <section className="page-content">
          <EmptyState
            icon={SearchX}
            title={t("purchasing.notFound")}
            description={t("purchasing.notFoundBody")}
          />
        </section>
      </>
    );
  }

  const canEdit =
    viewer.role === "admin" || viewer.role === "purchasing_officer";

  const canCancel =
    canEdit &&
    (request.status === "pending" || request.status === "in_progress");

  const order = request.orders;

  const onCancel = () =>
    cancel.mutate(undefined, {
      onSuccess: () => {
        setCancelOpen(false);
        toast.success(
          t("purchasing.cancelled"),
        );
      },
      onError: (error) => {
        setCancelOpen(false);
        toast.error(purchasingErrorMessage(error, t));
      },
    });

  return (
    <>
      <PageHeader
        title={`${title} ${order?.order_number ?? ""}`.trim()}
        subtitle={t("purchasing.detailsSubtitle")}
        actions={
          <div className="flex flex-wrap gap-2">
            {canCancel && (
              <Button
                variant="outline"
                className="h-10 gap-2 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => setCancelOpen(true)}
              >
                <XCircle className="size-4" />
                {t("purchasing.cancel")}
              </Button>
            )}
            {back}
          </div>
        }
      />

      <section className="page-content space-y-6">
        {/* Purchase Request Information */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList className="size-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold">
                {t("purchasing.detailsTitle")}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t("purchasing.detailsHint")}
              </p>
            </div>
          </div>

          <Card className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              <Info
                label={t("purchasing.info.status")}
              >
                <StatusBadge status={request.status} />
              </Info>

              <Info
                label={t("purchasing.info.order")}
                icon={<Package className="size-4" />}
              >
                {order ? (
                  <Link
                    to="/orders/$id"
                    params={{ id: order.id }}
                    className="font-semibold text-primary hover:underline"
                  >
                    {order.order_number}
                  </Link>
                ) : (
                  "—"
                )}
              </Info>

              <Info
                label={t("purchasing.info.orderStatus")}
              >
                {order ? <StatusBadge status={order.status} /> : "—"}
              </Info>

              <Info
                label={t("purchasing.info.branch")}
                icon={<Building2 className="size-4" />}
              >
                {order?.branches?.name ?? "—"}
              </Info>

              <Info
                label={t("purchasing.info.created")}
                icon={<CalendarDays className="size-4" />}
              >
                {formatDate(request.created_at)}
              </Info>
            </div>

            {(request.notes || order?.notes) && (
              <div className="border-t p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <FileText className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("purchasing.info.notes")}
                    </p>
                    <p className="whitespace-pre-wrap break-words text-sm leading-6">
                      {request.notes || order?.notes}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Purchase Items */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Package className="size-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold">
                {t("purchasing.itemsTitle")}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t("purchasing.itemsHint")}
              </p>
            </div>
          </div>

          {request.purchase_request_items.length === 0 ? (
            <EmptyState
              title={t("purchasing.noItems")}
            />
          ) : (
            <PurchaseItemsEditor
              key={request.id}
              request={request}
              stock={stock}
              canEdit={canEdit}
            />
          )}
        </div>
      </section>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        busy={cancel.isPending}
        title={t("purchasing.cancelConfirm.title")}
        description={t("purchasing.cancelConfirm.body")}
        onConfirm={onCancel}
      />
    </>
  );
}

function Info({
  label,
  children,
  icon,
}: {
  label: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2 bg-card p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>

      <div className="break-words text-sm font-semibold">
        {children}
      </div>
    </div>
  );
}
