import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { NewOrderPage } from "@/features/office/pages/NewOrderPage";

export const Route = createFileRoute("/_authenticated/office/orders/new")({
  beforeLoad: guard("newOrder"),
  component: NewOrderPage,
});
