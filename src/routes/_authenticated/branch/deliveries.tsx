import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DeliveriesPage } from "@/features/branch/pages/DeliveriesPage";

export const Route = createFileRoute("/_authenticated/branch/deliveries")({
  beforeLoad: guard("branchDeliveries"),
  component: DeliveriesPage,
});
