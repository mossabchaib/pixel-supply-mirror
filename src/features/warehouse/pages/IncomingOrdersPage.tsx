import { useTranslation } from "react-i18next";
import { ClipboardCheck, Inbox } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { useAvailableStock, useIncomingOrders } from "../api/useIncomingOrders";
import { OrderReviewCard } from "../components/OrderReviewCard";
import { SectionTitle } from "../components/SectionTitle";
import { formatNumber } from "../components/format";

export function IncomingOrdersPage() {
  const { t } = useTranslation();
  const orders = useIncomingOrders();
  const stock = useAvailableStock();
  const title = t("nav.incomingOrders");
  const subtitle = t("warehouse.orders.subtitle");

  if (orders.isLoading || stock.isLoading) return <LoadingSkeleton />;
  if (orders.isError || stock.isError || !orders.data || !stock.data) {
    return (
      <>
        <PageHeader title={title} subtitle={subtitle} />
        <EmptyState
          title={t("common.error")}
          action={
            <Button
              variant="outline"
              onClick={() => {
                orders.refetch();
                stock.refetch();
              }}
            >
              {t("common.retry")}
            </Button>
          }
        />
      </>
    );
  }

  const sent = orders.data.filter((o) => o.status === "sent").length;
  const reviewing = orders.data.length - sent;

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <section className="page-content space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            title={t("warehouse.orders.newCount")}
            value={formatNumber(sent)}
            icon={Inbox}
          />
          <StatCard
            title={t("warehouse.orders.reviewCount")}
            value={formatNumber(reviewing)}
            icon={ClipboardCheck}
          />
        </div>
        <SectionTitle title={t("nav.incomingOrders")} />
        {orders.data.length === 0 ? (
          <EmptyState
            title={t("warehouse.orders.empty")}
            description={t("warehouse.orders.emptyBody")}
          />
        ) : (
          <div className="space-y-4">
            {orders.data.map((order) => (
              <OrderReviewCard key={order.id} order={order} available={stock.data} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
