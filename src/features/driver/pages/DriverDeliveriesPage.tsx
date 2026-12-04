
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Navigation,
  Search,
  TriangleAlert,
  XCircle,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useDriverDeliveries } from "../api/useDriverDeliveries";
import { tabStatuses, type DriverDelivery, type DriverTab } from "../api/types";
import { DeliveryCard } from "../components/DeliveryCard";
import { useLocale } from "../hooks/useLocale";

const tabOrder: DriverTab[] = ["toStart", "onTheWay", "completed", "failed"];

function inTab(delivery: DriverDelivery, tab: DriverTab) {
  return (tabStatuses[tab] as readonly string[]).includes(delivery.status);
}

export function DriverDeliveriesPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const viewer = useViewer();

  const { data, isLoading, isError, refetch, isFetching } =
    useDriverDeliveries(viewer.userId);

  const [pickedTab, setPickedTab] = useState<DriverTab | null>(null);
  const [search, setSearch] = useState("");

  const deliveries = useMemo(() => data ?? [], [data]);
  const nf = new Intl.NumberFormat(locale);

  const counts = useMemo(
    () => ({
      toStart: deliveries.filter((d) => inTab(d, "toStart")).length,
      onTheWay: deliveries.filter((d) => inTab(d, "onTheWay")).length,
      completed: deliveries.filter((d) => inTab(d, "completed")).length,
      failed: deliveries.filter((d) => inTab(d, "failed")).length,
    }),
    [deliveries],
  );

  // Default tab: "On the way" if any exist, otherwise "To start".
  // Once the driver picks a tab it stays.
  const tab: DriverTab =
    pickedTab ?? (counts.onTheWay > 0 ? "onTheWay" : "toStart");

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();

    return deliveries.filter(
      (d) =>
        inTab(d, tab) &&
        (!q ||
          d.blNumber.toLowerCase().includes(q) ||
          d.orderNumber.toLowerCase().includes(q) ||
          d.branchName.toLowerCase().includes(q)),
    );
  }, [deliveries, tab, search]);

  const header = (
    <PageHeader
      title={t("nav.driverDeliveries")}
      subtitle={t("driver.deliveries.subtitle", {
        name: viewer.profile.full_name,
      })}
    />
  );

  if (isLoading) {
    return (
      <>
        {header}
        <LoadingSkeleton />
      </>
    );
  }

  if (isError) {
    return (
      <>
        {header}
        <div className="rounded-xl border border-red-200 bg-red-50/50 p-6 dark:border-red-900/50 dark:bg-red-950/10">
          <EmptyState
            icon={TriangleAlert}
            title={t("common.error")}
            description={t("driver.deliveries.errorBody")}
            action={
              <Button
                className="mt-4 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary/90"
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

  return (
    <>
      {header}

      <section className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            title={t("driver.deliveries.stats.assigned")}
            value={nf.format(counts.toStart)}
            icon={ClipboardList}
          />

          <StatCard
            title={t("driver.deliveries.stats.inTransit")}
            value={nf.format(counts.onTheWay)}
            icon={Navigation}
          />

          <StatCard
            title={t("driver.deliveries.stats.delivered")}
            value={nf.format(counts.completed)}
            icon={CheckCircle2}
          />

          <StatCard
            title={t("driver.deliveries.stats.failed")}
            value={nf.format(counts.failed)}
            icon={XCircle}
          />
        </div>

        {/* Deliveries section */}
        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
          {/* Section heading */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Truck className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground">
                  {t("driver.deliveries.sectionTitle")}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t("driver.deliveries.subtitle", {
                    name: viewer.profile.full_name,
                  })}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {t("roles.driver")}
            </span>
          </div>

          <div className="space-y-5 p-4 sm:p-6">
            {/* Tabs */}
            <Tabs
              value={tab}
              onValueChange={(v) => setPickedTab(v as DriverTab)}
            >
              <TabsList className="grid h-auto w-full grid-cols-2 gap-2 bg-transparent p-0 sm:grid-cols-4">
                {tabOrder.map((key) => {
                  const isActive = tab === key;

                  return (
                    <TabsTrigger
                      key={key}
                      value={key}
                      className="
                        flex min-h-12 items-center justify-center gap-2
                        rounded-lg border border-border bg-background
                        px-3 py-2 text-sm font-medium text-muted-foreground
                        shadow-none transition-all
                        hover:bg-muted/60 hover:text-foreground
                        data-[state=active]:border-primary
                        data-[state=active]:bg-primary
                        data-[state=active]:text-primary-foreground
                        data-[state=active]:shadow-sm
                      "
                    >
                      <span>
                        {t(`driver.deliveries.tabs.${key}`, {
                          count: nf.format(counts[key]),
                        })}
                      </span>

                      <span
                        className={`
                          inline-flex min-w-6 items-center justify-center
                          rounded-md px-1.5 py-0.5 text-[11px] font-semibold
                          ${
                            isActive
                              ? "bg-white/15 text-white"
                              : "bg-muted text-muted-foreground"
                          }
                        `}
                      >
                        {nf.format(counts[key])}
                      </span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>

            {/* Search and results count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  className="
                    h-11 rounded-lg border-border bg-background
                    ps-9 pe-4 text-sm shadow-none
                    placeholder:text-muted-foreground
                    focus-visible:border-primary
                    focus-visible:ring-primary/20
                  "
                  value={search}
                  aria-label={t("driver.deliveries.searchLabel")}
                  placeholder={t("driver.deliveries.searchPlaceholder")}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground sm:justify-end">
                <span>
                  {nf.format(visible.length)} / {nf.format(deliveries.filter((d) => inTab(d, tab)).length)}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Delivery cards */}
            {visible.length === 0 ? (
              <div className="rounded-lg border border-dashed bg-muted/10 px-4 py-2">
                <EmptyState
                  title={t(
                    search.trim()
                      ? "common.noResults"
                      : `driver.deliveries.empty.${tab}`,
                  )}
                  description={t(
                    search.trim()
                      ? "driver.deliveries.emptySearchBody"
                      : "driver.deliveries.empty.body",
                  )}
                />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((delivery) => (
                  <DeliveryCard
                    key={delivery.id}
                    delivery={delivery}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
