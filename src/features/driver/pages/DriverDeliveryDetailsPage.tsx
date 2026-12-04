
import { useState, type ReactNode } from "react";
import { Link, getRouteApi } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Navigation,
  Phone,
  TriangleAlert,
  XCircle,
  ClipboardList,
  Package,
  CalendarDays,
  UserRound,
  Truck,
  FileText,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { DriverActionError, getDriverErrorMessage } from "../api/driverApi";
import { useDriverDelivery } from "../api/useDriverDelivery";
import { useUpdateDelivery } from "../api/useUpdateDelivery";
import { canConfirm, canFail, canStart, type DriverUpdateInput } from "../api/types";
import { ConfirmDeliveryModal } from "../components/ConfirmDeliveryModal";
import { DeliveryTimeline } from "../components/DeliveryTimeline";
import { FailDeliveryModal } from "../components/FailDeliveryModal";
import { useLocale } from "../hooks/useLocale";

const routeApi = getRouteApi("/_authenticated/driver/deliveries/$id");

type DialogKind = "start" | "fail" | "confirm" | null;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-muted/20">
      <dt className="mb-2 text-xs font-medium text-muted-foreground">
        {label}
      </dt>
      <dd className="break-words text-sm font-semibold leading-relaxed text-foreground">
        {children}
      </dd>
    </div>
  );
}

export function DriverDeliveryDetailsPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const viewer = useViewer();
  const { id } = routeApi.useParams();
  const {
    data: delivery,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useDriverDelivery(viewer.userId, id);
  const update = useUpdateDelivery();
  const [dialog, setDialog] = useState<DialogKind>(null);
  const busy = update.isPending;

  const backButton = (
    <Button
      asChild
      variant="outline"
      className="mt-4 h-11 gap-2 rounded-lg border-border bg-background px-5 hover:bg-muted"
    >
      <Link to="/driver/deliveries">
        <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        {t("driver.actions.back")}
      </Link>
    </Button>
  );

  if (isLoading) {
    return (
      <>
        <PageHeader title={t("nav.driverDeliveryDetails")} />
        <LoadingSkeleton />
      </>
    );
  }

  if (isError) {
    return (
      <>
        <PageHeader title={t("nav.driverDeliveryDetails")} />
        <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6">
          <EmptyState
            icon={TriangleAlert}
            title={t("common.error")}
            description={t("driver.deliveries.errorBody")}
            action={
              <Button
                className="mt-4 h-11 rounded-lg px-6"
                disabled={isFetching}
                onClick={() => refetch()}
              >
                {t("common.retry")}
              </Button>
            }
          />
        </div>
      </>
    );
  }

  if (!delivery) {
    return (
      <>
        <PageHeader title={t("nav.driverDeliveryDetails")} />
        <EmptyState
          title={t("driver.details.notFound")}
          description={t("driver.details.notFoundBody")}
          action={backButton}
        />
      </>
    );
  }

  function run(input: DriverUpdateInput, successMessage: string) {
    update.mutate(input, {
      onSuccess: () => {
        toast.success(successMessage);
        setDialog(null);
      },
      onError: (error) => {
        toast.error(getDriverErrorMessage(error));
        if (
          error instanceof DriverActionError &&
          (error.code === "invalid_transition" ||
            error.code === "not_your_delivery" ||
            error.code === "not_a_driver")
        ) {
          setDialog(null);
        }
      },
    });
  }

  const nf = new Intl.NumberFormat(locale);
  const mapsUrl = delivery.branchAddress
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(delivery.branchAddress)}`
    : null;
  const showActions =
    canStart(delivery.status) || canConfirm(delivery.status) || canFail(delivery.status);

  return (
    <>
      <PageHeader
        title={t("nav.driverDeliveryDetails")}
        subtitle={t("driver.details.subtitle", { number: delivery.blNumber })}
        actions={
          <Button
            asChild
            variant="outline"
            className="h-11 gap-2 rounded-lg border-border bg-background px-5 hover:bg-muted"
          >
            <Link to="/driver/deliveries">
              <ArrowRight className="h-4 w-4 ltr:rotate-180" />
              {t("driver.actions.back")}
            </Link>
          </Button>
        }
      />

      <section className="space-y-6">

        {/* Delivery Summary */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  {t("driver.details.summary")}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {delivery.blNumber}
                </p>
              </div>
            </div>

            <StatusBadge status={delivery.status} />
          </div>

          <div className="p-4 sm:p-6">
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Field label={t("driver.fields.blNumber")}>
                <bdi>{delivery.blNumber}</bdi>
              </Field>

              <Field label={t("driver.fields.orderNumber")}>
                <bdi>{delivery.orderNumber}</bdi>
              </Field>

              <Field label={t("driver.fields.branch")}>
                {delivery.branchName}
              </Field>

              <Field label={t("driver.fields.createdAt")}>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
                  {new Date(delivery.createdAt).toLocaleString(locale)}
                </span>
              </Field>

              {delivery.branchAddress && (
                <Field label={t("driver.fields.address")}>
                  <div className="space-y-3">
                    <p>{delivery.branchAddress}</p>
                    {mapsUrl && (
                      <Button
                        asChild
                        variant="outline"
                        className="h-9 gap-2 rounded-lg border-primary/20 text-primary hover:bg-primary/5"
                      >
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MapPin className="h-4 w-4" />
                          {t("driver.actions.openInMaps")}
                        </a>
                      </Button>
                    )}
                  </div>
                </Field>
              )}

              {delivery.branchPhone && (
                <Field label={t("driver.fields.phone")}>
                  <a
                    href={`tel:${delivery.branchPhone.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-9 items-center gap-2 text-primary transition-colors hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <bdi>{delivery.branchPhone}</bdi>
                  </a>
                </Field>
              )}

              {delivery.orderNotes && (
                <Field label={t("driver.fields.orderNotes")}>
                  {delivery.orderNotes}
                </Field>
              )}

              {delivery.deliveredAt && (
                <Field label={t("driver.fields.deliveredAt")}>
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
                    {new Date(delivery.deliveredAt).toLocaleString(locale)}
                  </span>
                </Field>
              )}

              {delivery.receiverName && (
                <Field label={t("driver.fields.receiverName")}>
                  <span className="inline-flex items-center gap-2">
                    <UserRound className="h-4 w-4 shrink-0 text-primary" />
                    {delivery.receiverName}
                  </span>
                </Field>
              )}

              {delivery.status !== "failed" && delivery.driverNote && (
                <Field label={t("driver.fields.driverNote")}>
                  {delivery.driverNote}
                </Field>
              )}
            </dl>
          </div>
        </div>

        {/* Failed Delivery Alert */}
        {delivery.status === "failed" && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-5"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <XCircle className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-destructive">
                  {t("driver.details.failedTitle")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  {delivery.driverNote ?? t("driver.details.noReason")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Delivery Actions */}
        {showActions && (
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Truck className="h-5 w-5" />
              </div>
              <h2 className="text-base font-semibold text-foreground">
                {t("driver.details.actions")}
              </h2>
            </div>

            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:p-5">
              {canStart(delivery.status) && (
                <Button
                  className="h-11 gap-2 rounded-lg px-6 shadow-sm sm:min-w-48"
                  disabled={busy}
                  onClick={() => setDialog("start")}
                >
                  <Navigation className="h-4 w-4" />
                  {t("driver.actions.start")}
                </Button>
              )}

              {canConfirm(delivery.status) && (
                <Button
                  className="h-11 gap-2 rounded-lg px-6 shadow-sm sm:min-w-48"
                  disabled={busy}
                  onClick={() => setDialog("confirm")}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {t("driver.actions.confirm")}
                </Button>
              )}

              {canFail(delivery.status) && (
                <Button
                  variant="outline"
                  className="h-11 gap-2 rounded-lg border-destructive/30 px-6 text-destructive hover:bg-destructive/5 hover:text-destructive sm:min-w-48"
                  disabled={busy}
                  onClick={() => setDialog("fail")}
                >
                  <XCircle className="h-4 w-4" />
                  {t("driver.actions.fail")}
                </Button>
              )}
            </div>
          </div>
        )}

        {delivery.status === "pending" && (
          <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("driver.details.pendingNote")}
            </p>
          </div>
        )}

        {/* Delivery Progress */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Navigation className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-foreground">
              {t("driver.details.progress")}
            </h2>
          </div>
          <div className="p-4 sm:p-6">
            <DeliveryTimeline delivery={delivery} />
          </div>
        </div>

        {/* Delivery Items */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                {t("driver.details.items")}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {nf.format(delivery.items.length)}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {delivery.items.length === 0 ? (
              <EmptyState title={t("driver.details.noItems")} />
            ) : (
              <div className="overflow-hidden rounded-lg border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="px-4 py-3 text-start font-semibold text-muted-foreground">
                          {t("driver.fields.product")}
                        </th>
                        <th className="px-4 py-3 text-start font-semibold text-muted-foreground">
                          {t("driver.fields.sku")}
                        </th>
                        <th className="px-4 py-3 text-start font-semibold text-muted-foreground">
                          {t("driver.fields.unit")}
                        </th>
                        <th className="px-4 py-3 text-start font-semibold text-muted-foreground">
                          {t("driver.fields.quantity")}
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-border">
                      {delivery.items.map((item) => (
                        <tr
                          key={item.id}
                          className="transition-colors hover:bg-muted/30"
                        >
                          <td className="px-4 py-3.5 font-medium text-foreground">
                            {item.productName}
                          </td>
                          <td className="px-4 py-3.5 text-muted-foreground">
                            <bdi>{item.sku}</bdi>
                          </td>
                          <td className="px-4 py-3.5 text-muted-foreground">
                            {item.unit}
                          </td>
                          <td className="px-4 py-3.5 font-semibold tabular-nums text-foreground">
                            {nf.format(item.requestedQty)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={dialog === "start"}
        onOpenChange={(open) => !busy && setDialog(open ? "start" : null)}
        busy={busy}
        title={t("driver.dialogs.start.title")}
        description={t("driver.dialogs.start.description")}
        onConfirm={() => run({ id: delivery.id, status: "in_transit" }, t("driver.toasts.started"))}
      />

      <ConfirmDeliveryModal
        open={dialog === "confirm"}
        onOpenChange={(open) => !busy && setDialog(open ? "confirm" : null)}
        busy={busy}
        onSubmit={({ receiver, note }) =>
          run(
            { id: delivery.id, status: "delivered", receiver, note },
            t("driver.toasts.confirmed"),
          )
        }
      />

      <FailDeliveryModal
        open={dialog === "fail"}
        onOpenChange={(open) => !busy && setDialog(open ? "fail" : null)}
        busy={busy}
        onSubmit={(reason) =>
          run({ id: delivery.id, status: "failed", note: reason }, t("driver.toasts.failed"))
        }
      />
    </>
  );
}
