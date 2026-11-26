import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { OrderDetailsPage } from "@/features/orders/pages/OrderDetailsPage";

export const Route = createFileRoute("/_authenticated/orders/$id")({
  beforeLoad: guard("orderDetails"),
  component: OrderDetailsPage,
});
