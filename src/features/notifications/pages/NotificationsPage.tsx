import { useRouter } from "@tanstack/react-router";
import { Bell, CheckCheck, Clock, Inbox, ArrowUpLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useLocale } from "@/lib/useLocale";
import { useMarkRead, useNotifications } from "../api/useNotifications";

// Extra details stored by the database: order number, BL number, product name
function details(params: unknown): string {
  if (!params || typeof params !== "object") return "";
  const p:any = params as Record<string, unknown>;
  return [p.order, p.bl, p.product]
    .filter((v): v is string => typeof v === "string" && v.length > 0)
    .join(" · ");
}

export function NotificationsPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const router = useRouter();

  // The database stores event keys (events.newOrder...). Anything else is shown as it is.
  function text(value: string | null | undefined): string {
    if (!value) return "";
    return value.startsWith("events.") ? t(value) : value;
  }

  const viewer = useViewer();
  const { data = [], isLoading } = useNotifications(viewer.userId);
  const markRead = useMarkRead(viewer.userId);
  const hasUnread = data.some((n) => !n.is_read);
  const unreadCount = data.filter((n) => !n.is_read).length;

  // Mark as read, then go to the page of the notification (client-side, no page reload)
  function openNotification(id: string, isRead: boolean, link: string | null) {
    if (!isRead) markRead.mutate(id);
    if (link && link !== "/notifications") router.history.push(link);
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bell className="h-4 w-4" />
            <span>{t("notifications.header.center")}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("notifications.header.title")}</h1>
          <p className="text-sm text-muted-foreground">
            {t("notifications.header.subtitle")}
          </p>
        </div>

        {hasUnread && (
          <Button
            variant="outline"
            size="sm"
            className="gap-2 rounded-xl"
            onClick={() => markRead.mutate(undefined)}
            disabled={markRead.isPending}
          >
            <CheckCheck className="h-4 w-4" />
            {t("notifications.header.markAllRead")}
          </Button>
        )}
      </div>

      {/* Summary */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="flex items-center gap-4 rounded-2xl border p-4 shadow-none">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t("notifications.summary.total")}</p>
            <p className="text-2xl font-bold tabular-nums">{data.length}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 rounded-2xl border p-4 shadow-none">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600">
            <Inbox className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t("notifications.summary.unread")}</p>
            <p className="text-2xl font-bold tabular-nums">{unreadCount}</p>
          </div>
        </Card>
      </div>

      {/* Notifications */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">{t("notifications.list.title")}</h2>
          <span className="text-xs text-muted-foreground">
            {t("notifications.list.count", { count: data.length })}
          </span>
        </div>

        {isLoading ? (
          <Card className="flex items-center justify-center gap-3 rounded-2xl p-12 shadow-none">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-sm text-muted-foreground">{t("notifications.list.loading")}</p>
          </Card>
        ) : data.length === 0 ? (
          <Card className="flex flex-col items-center justify-center rounded-2xl border-dashed py-16 text-center shadow-none">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
              <Bell className="h-7 w-7 text-muted-foreground" />
            </div>
            <h3 className="font-semibold">{t("notifications.empty.title")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("notifications.empty.description")}
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {data.map((n) => {
              const extra = details((n as { params?: unknown }).params);
              const clickable = Boolean(n.link) || !n.is_read;

              return (
                <div
                  key={n.id}
                  role={clickable ? "button" : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onClick={() => openNotification(n.id, n.is_read, n.link)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openNotification(n.id, n.is_read, n.link);
                    }
                  }}
                  className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl"
                >
                  <Card
                    className={`group relative overflow-hidden rounded-2xl p-4 shadow-none transition-all hover:border-primary/30 hover:shadow-sm sm:p-5 ${
                      n.is_read
                        ? "bg-card"
                        : "border-primary/30 bg-primary/[0.025]"
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        n.is_read
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary/10 text-primary"
                      }`}>
                        <Bell className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-sm sm:text-base">
                            {text(n.title)}
                          </h3>
                          {extra && (
                            <span dir="ltr" className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                              {extra}
                            </span>
                          )}
                          {!n.is_read && (
                            <span className="h-2 w-2 rounded-full bg-primary" />
                          )}
                        </div>

                        {n.body && (
                          <p className="text-sm leading-6 text-muted-foreground">
                            {text(n.body)}
                          </p>
                        )}

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          <span>
                            {new Date(n.created_at).toLocaleString(locale)}
                          </span>
                          {!n.is_read && (
                            <span className="text-primary font-medium">
                              {t("notifications.list.newBadge")}
                            </span>
                          )}
                        </div>
                      </div>

                      {n.link && n.link !== "/notifications" && (
                        <ArrowUpLeft className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary ltr:-scale-x-100" />
                      )}
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}