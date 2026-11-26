import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { IncomingOrdersPage } from "@/features/warehouse/pages/IncomingOrdersPage";

export const Route = createFileRoute("/_authenticated/warehouse/incoming-orders")({
  beforeLoad: guard("incomingOrders"),
  component: IncomingOrdersPage,
});
