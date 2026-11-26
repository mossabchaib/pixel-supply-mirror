import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { ReportsPage } from "@/features/admin/pages/ReportsPage";

export const Route = createFileRoute("/_authenticated/admin/reports")({
  beforeLoad: guard("reports"),
  component: ReportsPage,
});
