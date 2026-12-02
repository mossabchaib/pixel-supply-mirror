
import { Link, useParams } from "@tanstack/react-router";
import {
  FileQuestion,
  Package,
  History,
  Route,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useOrder, useOrderHistory, useOrderItems } from "../api/useOrders";
import { OrderActions } from "../components/OrderActions";
import { OrderHistoryTable, parseStatusChange } from "../components/OrderHistoryTable";
import { OrderItemsTable } from "../components/OrderItemsTable";
import { OrderRelatedInfo } from "../components/OrderRelatedInfo";
import { OrderStatusTimeline } from "../components/OrderStatusTimeline";
import { OrderSummaryCard } from "../components/OrderSummaryCard";
import { QueryErrorState } from "../components/QueryErrorState";
import type { OrderStatus } from "../lib/orderStatus";

export function OrderDetailsPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const { id } = useParams({ strict: false }) as { id?: string };
  const order = useOrder(id);
  const items = useOrderItems(id);
  const isAdmin = viewer.role === "admin";
  const history = useOrderHistory(id, isAdmin && !!order.data);

  const title = t("nav.orderDetails");

  if (order.isLoading) return <LoadingSkeleton />;

  if (order.isError) {
    return (
      <>
        <PageHeader title={title} />
        <section className="page-content">
          <QueryErrorState onRetry={() => void order.refetch()} />
        </section>
      </>
    );
  }

  if (!order.data) {
    return (
      <>
        <PageHeader title={title} />
        <section className="page-content">
          <EmptyState
            icon={FileQuestion}
            title={t("orders.details.notFound")}
            action={
              <Button asChild variant="outline" className="gap-2 rounded-xl">
                <Link to="/dashboard">
                  <ArrowRight className="h-4 w-4" />
                  {t("nav.dashboard")}
                </Link>
              </Button>
            }
          />
        </section>
      </>
    );
  }

  const data = order.data;

  const reached: OrderStatus[] = (history.data ?? []).flatMap((row) => {
    const { from, to } = parseStatusChange(row.details);
    return [from, to].filter((s): s is OrderStatus => s !== null);
  });

  return (
    <div className="space-y-7 pb-8">

      {/* Page Header */}
      <PageHeader
        title={`${title} ${data.order_number}`}
        subtitle={t("orders.details.subtitle")}
        actions={<OrderActions order={data} />}
      />

      {/* Order Summary */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ClipboardList className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-semibold">{t("orders.details.overviewTitle")}</h2>
            <p className="text-xs text-muted-foreground">
              {t("orders.details.overviewSubtitle")}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-1 shadow-sm">
          <OrderSummaryCard order={data} />
        </div>
      </section>

      {/* Main Content */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Order Items */}
        <section className="min-w-0 space-y-4 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                <Package className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-semibold">
                  {t("orders.details.itemsTitle")}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t("orders.details.itemsSubtitle")}
                </p>
              </div>
            </div>
          </div>

          {items.isLoading ? (
            <LoadingSkeleton />
          ) : items.isError ? (
            <QueryErrorState onRetry={() => void items.refetch()} />
          ) : (
            <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <OrderItemsTable items={items.data ?? []} />
            </div>
          )}
        </section>

        {/* Order Timeline */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Route className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-semibold">
                {t("orders.timeline.title")}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t("orders.details.timelineSubtitle")}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
            <OrderStatusTimeline order={data} reached={reached} />
          </div>
        </section>
      </div>

      {/* Related Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600">
            <ClipboardList className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-semibold">{t("orders.details.relatedTitle")}</h2>
            <p className="text-xs text-muted-foreground">
              {t("orders.details.relatedSubtitle")}
            </p>
          </div>
        </div>

        <OrderRelatedInfo orderId={data.id} role={viewer.role} />
      </section>

      {/* Admin History */}
      {isAdmin && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600">
              <History className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-semibold">
                {t("orders.details.historyTitle")}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t("orders.details.historySubtitle")}
              </p>
            </div>
          </div>

          {history.isLoading ? (
            <LoadingSkeleton />
          ) : history.isError ? (
            <QueryErrorState onRetry={() => void history.refetch()} />
          ) : (
            <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <OrderHistoryTable rows={history.data ?? []} />
            </div>
          )}
        </section>
      )}
    </div>
  );
}
