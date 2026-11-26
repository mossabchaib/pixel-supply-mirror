import { Bell, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useMarkRead, useNotifications } from "../api/useNotifications";

export function NotificationsPage() {
  const viewer = useViewer();
  const { data = [], isLoading } = useNotifications(viewer.userId);
  const markRead = useMarkRead(viewer.userId);
  const hasUnread = data.some((n) => !n.is_read);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">الإشعارات</h1>
        {hasUnread && (
          <Button variant="outline" size="sm" className="gap-2" onClick={() => markRead.mutate(undefined)}>
            <CheckCheck className="h-4 w-4" />
            تعليم الكل كمقروء
          </Button>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">جارٍ التحميل...</p>
      ) : data.length === 0 ? (
        <Card className="flex flex-col items-center gap-2 p-10 text-muted-foreground">
          <Bell className="h-8 w-8" />
          <p>لا توجد إشعارات</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {data.map((n) => {
            const content = (
              <Card className={`p-4 ${n.is_read ? "" : "border-primary/40 bg-primary/5"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{n.title}</p>
                    {n.body && <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>}
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {new Date(n.created_at).toLocaleString("ar-DZ")}
                  </span>
                </div>
              </Card>
            );
            return (
              <div key={n.id} onClick={() => !n.is_read && markRead.mutate(n.id)} className="cursor-pointer">
                {n.link ? <a href={n.link}>{content}</a> : content}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
