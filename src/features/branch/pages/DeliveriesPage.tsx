import { useState } from "react";
import { CircleAlert, ClipboardCheck, PackageCheck, Truck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/useLocale";
import { useDeliveries, type DeliveryRow } from "../api/useDeliveries";
import { BlPreviewDialog } from "../components/BlPreviewDialog";
import { ReviewDeliveryDialog } from "../components/ReviewDeliveryDialog";
import { formatDate } from "../lib/format";

const statusFilters = [
  "pending",
  "approved",
  "assigned",
  "in_transit",
  "delivered",
  "failed",
] as const;

export function DeliveriesPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const { data, isLoading, isError, refetch } = useDeliveries();
  const [reviewing, setReviewing] = useState<DeliveryRow | null>(null);
  const [viewing, setViewing] = useState<DeliveryRow | null>(null);

  const title = t("nav.branchDeliveries");
  const subtitle = t("branch.subtitle");

  if (isLoading) return <LoadingSkeleton />;

  if (isError || !data) {
    return (
      <>
        <PageHeader title={title} subtitle={subtitle} />
        <section className="page-content">
          <EmptyState
            icon={CircleAlert}
            title={t("common.error")}
            action={
              <Button variant="outline" onClick={() => void refetch()}>
                {t("common.retry")}
              </Button>
            }
          />
        </section>
      </>
    );
  }

  const isOpen = (row: DeliveryRow) => row.status === "pending" || row.status === "approved";
  const driverName = (row: DeliveryRow) => row.driver?.full_name || "—";
  const count = (statuses: DeliveryRow["status"][]) =>
    data.filter((row) => statuses.includes(row.status)).length;

  const columns: Column<DeliveryRow>[] = [
    {
      key: "bl",
      title: t("branch.columns.bl"),
      render: (row) => <span className="font-medium">{row.bl_number}</span>,
    },
    {
      key: "order",
      title: t("branch.columns.order"),
      render: (row) => row.orders?.order_number ?? "—",
    },
    {
      key: "branch",
      title: t("branch.columns.branch"),
      render: (row) => row.orders?.branches?.name ?? "—",
    },
    {
      key: "status",
      title: t("branch.columns.status"),
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "driver",
      title: t("branch.columns.driver"),
      render: (row) => driverName(row),
    },
    {
      key: "date",
      title: t("branch.columns.date"),
      render: (row) => (
        <span className="text-muted-foreground">{formatDate(row.created_at, locale)}</span>
      ),
    },
    {
      key: "actions",
      title: "",
      render: (row) => (
        <div className="flex flex-wrap items-center gap-2">
          {isOpen(row) && (
            <Button size="sm" onClick={() => setReviewing(row)}>
              {t("branch.review.open")}
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={() => setViewing(row)}>
            {t("branch.bl.view")}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <section className="page-content">
        <div className="section-title">
          <h2>{t("branch.listTitle")}</h2>
        </div>
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              icon={ClipboardCheck}
              title={t("branch.stats.review")}
              value={count(["pending", "approved"])}
            />
            <StatCard
              icon={Truck}
              title={t("branch.stats.onTheWay")}
              value={count(["assigned", "in_transit"])}
            />
            <StatCard
              icon={PackageCheck}
              title={t("branch.stats.delivered")}
              value={count(["delivered"])}
            />
          </div>

          {data.length === 0 ? (
            <EmptyState title={t("branch.empty")} description={t("branch.emptyBody")} />
          ) : (
            <DataTable
              rows={data}
              rowKey={(row) => row.id}
              columns={columns}
              searchText={(row) =>
                `${row.bl_number} ${row.orders?.order_number ?? ""} ${row.orders?.branches?.name ?? ""} ${driverName(row)}`
              }
              filters={statusFilters.map((value) => ({ value, label: t(`status.${value}`) }))}
              filterValue={(row) => row.status}
            />
          )}
        </div>
      </section>

      <ReviewDeliveryDialog
        key={reviewing?.id ?? "none"}
        note={reviewing}
        onClose={() => setReviewing(null)}
      />
      <BlPreviewDialog note={viewing} onClose={() => setViewing(null)} />
    </>
  );
}
