import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Eye, Printer } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { useDeliveryNotes, useOrdersToPrepare, type DeliveryNote } from "../api/useDeliveryNotes";
import { DeliveryNoteDialog } from "../components/DeliveryNoteDialog";
import { PrepareOrdersSection } from "../components/PrepareOrdersSection";
import { SectionTitle } from "../components/SectionTitle";
import { formatDate } from "../components/format";
import { printDeliveryNote } from "../components/printDeliveryNote";

export function DeliveryNotesPage() {
  const { t } = useTranslation();
  const notes = useDeliveryNotes();
  const toPrepare = useOrdersToPrepare();
  const [selected, setSelected] = useState<DeliveryNote | null>(null);
  const title = t("nav.deliveryNotes");
  const subtitle = t("warehouse.delivery.subtitle");

  if (notes.isLoading || toPrepare.isLoading) return <LoadingSkeleton />;
  if (notes.isError || toPrepare.isError || !notes.data || !toPrepare.data) {
    return (
      <>
        <PageHeader title={title} subtitle={subtitle} />
        <EmptyState
          title={t("common.error")}
          action={
            <Button
              variant="outline"
              onClick={() => {
                notes.refetch();
                toPrepare.refetch();
              }}
            >
              {t("common.retry")}
            </Button>
          }
        />
      </>
    );
  }

  const columns: Column<DeliveryNote>[] = [
    {
      key: "bl",
      title: t("warehouse.delivery.blNumber"),
      render: (n) => (
        <span className="font-medium" dir="ltr">
          {n.bl_number}
        </span>
      ),
    },
    {
      key: "order",
      title: t("warehouse.delivery.order"),
      render: (n) => <span dir="ltr">{n.orders?.order_number ?? "—"}</span>,
    },
    {
      key: "branch",
      title: t("warehouse.delivery.branch"),
      render: (n) => n.orders?.branches?.name ?? "—",
    },
    {
      key: "creator",
      title: t("warehouse.delivery.createdBy"),
      render: (n) => n.creator?.full_name || "—",
    },
    {
      key: "driver",
      title: t("warehouse.delivery.driver"),
      render: (n) => n.driver?.full_name || "—",
    },
    {
      key: "status",
      title: t("warehouse.delivery.status"),
      render: (n) => <StatusBadge status={n.status} />,
    },
    {
      key: "date",
      title: t("warehouse.delivery.createdAt"),
      render: (n) => formatDate(n.created_at),
    },
    {
      key: "actions",
      title: "",
      render: (n) => (
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            title={t("warehouse.delivery.details")}
            onClick={() => setSelected(n)}
          >
            <Eye />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title={t("warehouse.delivery.print.button")}
            onClick={() => printDeliveryNote(n, t)}
          >
            <Printer />
          </Button>
        </div>
      ),
    },
  ];

  const statuses = [
    "pending",
    "approved",
    "assigned",
    "in_transit",
    "delivered",
    "failed",
  ] as const;

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <section className="page-content space-y-6">
        {toPrepare.data.length > 0 && (
          <>
            <SectionTitle title={t("warehouse.delivery.toPrepare")} />
            <PrepareOrdersSection orders={toPrepare.data} />
          </>
        )}
        <SectionTitle title={t("nav.deliveryNotes")} />
        {notes.data.length === 0 ? (
          <EmptyState
            title={t("warehouse.delivery.empty")}
            description={t("warehouse.delivery.emptyBody")}
          />
        ) : (
          <DataTable
            rows={notes.data}
            columns={columns}
            rowKey={(n) => n.id}
            searchText={(n) =>
              `${n.bl_number} ${n.orders?.order_number ?? ""} ${n.orders?.branches?.name ?? ""}`
            }
            filterValue={(n) => n.status}
            filters={statuses.map((s) => ({ value: s, label: t(`status.${s}`) }))}
          />
        )}
      </section>
      {selected && <DeliveryNoteDialog note={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
