import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { BranchesPage } from "@/features/admin/pages/BranchesPage";

export const Route = createFileRoute("/_authenticated/admin/branches")({
  beforeLoad: guard("branches"),
  component: BranchesPage,
});
