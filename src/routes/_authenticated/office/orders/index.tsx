import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { OrdersPage } from "@/features/office/pages/OrdersPage";

export const Route = createFileRoute("/_authenticated/office/orders/")({
  beforeLoad: guard("officeOrders"),
  component: OrdersPage,
});
