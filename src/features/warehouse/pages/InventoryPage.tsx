import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Package, PackageX, Pencil, Plus, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInventory, type InventoryRow } from "../api/useInventory";
import { ProductFormModal } from "../components/ProductFormModal";
import { SectionTitle } from "../components/SectionTitle";
import { formatNumber } from "../components/format";

type Modal = { row: InventoryRow | null } | null;

export function InventoryPage() {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = useInventory();
  const [modal, setModal] = useState<Modal>(null);

  const addButton = (
    <Button className="gap-2" onClick={() => setModal({ row: null })}>
      <Plus /> {t("warehouse.inventory.addProduct")}
    </Button>
  );
  const title = t("nav.inventory");
  const subtitle = t("warehouse.inventory.subtitle");

  if (isLoading) return <LoadingSkeleton />;
  if (isError || !data) {
    return (
      <>
        <PageHeader title={title} subtitle={subtitle} />
        <EmptyState
          title={t("common.error")}
          action={
            <Button variant="outline" onClick={() => refetch()}>
              {t("common.retry")}
            </Button>
          }
        />
      </>
    );
  }

  const low = data.filter((r) => r.product.is_active && r.isLow);
  const empty = data.filter((r) => r.product.is_active && r.available <= 0);

  const stateOf = (r: InventoryRow) => (!r.product.is_active ? "inactive" : r.isLow ? "low" : "ok");

  const columns: Column<InventoryRow>[] = [
    {
      key: "sku",
      title: t("warehouse.inventory.sku"),
      render: (r) => <span dir="ltr">{r.product.sku}</span>,
    },
    {
      key: "name",
      title: t("warehouse.inventory.name"),
      render: (r) => <span className="font-medium">{r.product.name}</span>,
    },
    {
      key: "unit",
      title: t("warehouse.inventory.unit"),
      render: (r) => r.product.unit,
    },
    {
      key: "quantity",
      title: t("warehouse.inventory.quantityShort"),
      render: (r) => formatNumber(r.quantity),
    },
    {
      key: "reserved",
      title: t("warehouse.inventory.reserved"),
      render: (r) => formatNumber(r.reserved),
    },
    {
      key: "available",
      title: t("warehouse.inventory.available"),
      render: (r) => (
        <span
          className={
            r.product.is_active && r.isLow
              ? "inline-flex items-center gap-1 font-semibold text-destructive"
              : ""
          }
        >
          {r.product.is_active && r.isLow && <TriangleAlert size={14} aria-hidden="true" />}
          {formatNumber(r.available)}
        </span>
      ),
    },
    {
      key: "min",
      title: t("warehouse.inventory.minLevel"),
      render: (r) => formatNumber(r.product.min_stock_level),
    },
    {
      key: "state",
      title: t("warehouse.inventory.state"),
      render: (r) => {
        const state = stateOf(r);
        if (state === "inactive")
          return <Badge variant="secondary">{t("warehouse.inventory.inactive")}</Badge>;
        if (state === "low")
          return <Badge variant="destructive">{t("warehouse.inventory.low")}</Badge>;
        return <Badge variant="outline">{t("warehouse.inventory.ok")}</Badge>;
      },
    },
    {
      key: "actions",
      title: "",
      render: (r) => (
        <Button
          variant="ghost"
          size="icon"
          title={t("warehouse.inventory.editProduct")}
          onClick={() => setModal({ row: r })}
        >
          <Pencil />
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} actions={addButton} />
      <section className="page-content space-y-6">
        {data.length === 0 ? (
          <EmptyState
            title={t("warehouse.inventory.empty")}
            description={t("warehouse.inventory.emptyBody")}
            action={addButton}
          />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                title={t("warehouse.inventory.totalProducts")}
                value={formatNumber(data.length)}
                icon={Package}
              />
              <StatCard
                title={t("warehouse.inventory.lowCount")}
                value={formatNumber(low.length)}
                icon={TriangleAlert}
              />
              <StatCard
                title={t("warehouse.inventory.outCount")}
                value={formatNumber(empty.length)}
                icon={PackageX}
              />
            </div>
            <SectionTitle title={t("warehouse.inventory.list")} />
            <DataTable
              rows={data}
              columns={columns}
              rowKey={(r) => r.product.id}
              searchText={(r) => `${r.product.name} ${r.product.sku}`}
              filterValue={stateOf}
              filters={[
                {
                  value: "low",
                  label: t("warehouse.inventory.low"),
                },
                { value: "ok", label: t("warehouse.inventory.ok") },
                {
                  value: "inactive",
                  label: t("warehouse.inventory.inactive"),
                },
              ]}
            />
          </>
        )}
      </section>
      {modal && (
        <ProductFormModal
          key={modal.row?.product.id ?? "new"}
          row={modal.row}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
