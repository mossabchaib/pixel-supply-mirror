import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";

export const Route = createFileRoute("/_authenticated/dashboard")({
  beforeLoad: guard("dashboard"),
  component: DashboardPage,
});
