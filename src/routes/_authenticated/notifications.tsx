import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { NotificationsPage } from "@/features/notifications/pages/NotificationsPage";

export const Route = createFileRoute("/_authenticated/notifications")({
  beforeLoad: guard("notifications"),
  component: NotificationsPage,
});
