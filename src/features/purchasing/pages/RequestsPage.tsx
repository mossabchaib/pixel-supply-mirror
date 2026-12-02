
import { Link } from "@tanstack/react-router";
import {
  CircleAlert,
  Clock,
  PackageCheck,
  PackageSearch,
  ShoppingCart,
  ArrowUpLeft,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  usePurchaseRequests,
  type PurchaseRequestRow,
} from "../api/usePurchaseRequests";
import { formatDate } from "../lib/format";

const statusFilters = [
  "pending",
  "in_progress",
  "purchased",
  "cancelled",
] as const;

export function RequestsPage() {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = usePurchaseRequests();

  const title = t("nav.purchaseRequests");
  const subtitle = t("purchasing.subtitle");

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

  const count = (status: PurchaseRequestRow["status"]) =>
    data.filter((row) => row.status === status).length;

  const columns: Column<PurchaseRequestRow>[] = [
    {
      key: "order",
      title: t("purchasing.columns.order"),
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShoppingCart className="size-4" />
          </div>
          <span className="font-semibold text-foreground">
            {row.orders?.order_number ?? "—"}
          </span>
        </div>
      ),
    },
    {
      key: "branch",
      title: t("purchasing.columns.branch"),
      render: (row) => (
        <span className="text-sm font-medium text-foreground">
          {row.orders?.branches?.name ?? "—"}
        </span>
      ),
    },
    {
      key: "items",
      title: t("purchasing.columns.items"),
      render: (row) => (
        <div className="flex items-center gap-2">
          <PackageSearch className="size-4 text-muted-foreground" />
          <span className="font-semibold tabular-nums">
            {row.purchase_request_items.length}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      title: t("purchasing.columns.status"),
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "date",
      title: t("purchasing.columns.date"),
      render: (row) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(row.created_at)}
        </span>
      ),
    },
    {
      key: "actions",
      title: "",
      render: (row) => (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-9 gap-2 rounded-xl px-3"
        >
          <Link to="/purchasing/requests/$id" params={{ id: row.id }}>
            {t("purchasing.open")}
            <ArrowUpLeft className="size-3.5" />
          </Link>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />

      <section className="page-content space-y-7">
        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            icon={Clock}
            title={t("purchasing.stats.pending")}
            value={count("pending")}
          />

          <StatCard
            icon={PackageSearch}
            title={t("purchasing.stats.inProgress")}
            value={count("in_progress")}
          />

          <StatCard
            icon={PackageCheck}
            title={t("purchasing.stats.purchased")}
            value={count("purchased")}
          />
        </div>

        {/* Requests Table */}
        <Card className="overflow-hidden rounded-2xl border shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShoppingCart className="size-5" />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  {t("purchasing.listTitle")}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t("purchasing.requestsCount", { count: data.length })}
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            {data.length === 0 ? (
              <EmptyState
                title={t("purchasing.empty")}
                description={t("purchasing.emptyBody")}
              />
            ) : (
              <DataTable
                rows={data}
                rowKey={(row) => row.id}
                columns={columns}
                searchText={(row) =>
                  `${row.orders?.order_number ?? ""} ${
                    row.orders?.branches?.name ?? ""
                  }`
                }
                filters={statusFilters.map((value) => ({
                  value,
                  label: t(`status.${value}`),
                }))}
                filterValue={(row) => row.status}
              />
            )}
          </div>
        </Card>
      </section>
    </>
  );
}
