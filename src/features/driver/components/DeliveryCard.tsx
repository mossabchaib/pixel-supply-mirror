import { Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { cn } from "@/lib/utils";
import { canStart, type DriverDelivery } from "../api/types";
import { useLocale } from "../hooks/useLocale";

/** Whole card is one link to the details page; the button is a visual call to action inside it. */
export function DeliveryCard({ delivery }: { delivery: DriverDelivery }) {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <Link
      to="/driver/deliveries/$id"
      params={{ id: delivery.id }}
      className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="flex h-full flex-col gap-4 p-4 transition-colors hover:bg-muted/50">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{t("driver.fields.blNumber")}</p>
            <bdi className="block truncate text-base font-semibold">{delivery.blNumber}</bdi>
          </div>
          <StatusBadge status={delivery.status} />
        </div>

        <div className="space-y-1 text-sm">
          <p>
            <span className="text-muted-foreground">{t("driver.fields.orderNumber")}: </span>
            <bdi className="font-medium">{delivery.orderNumber}</bdi>
          </p>
          <p className="font-medium">{delivery.branchName}</p>
          {delivery.branchAddress && (
            <p className="flex items-start gap-1.5 text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{delivery.branchAddress}</span>
            </p>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          {t("driver.fields.createdAt")}: {new Date(delivery.createdAt).toLocaleDateString(locale)}
        </p>

        <span className={cn(buttonVariants(), "mt-auto h-11 w-full gap-2")}>
          {t(canStart(delivery.status) ? "driver.card.start" : "driver.card.open")}
          <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
        </span>
      </Card>
    </Link>
  );
}
