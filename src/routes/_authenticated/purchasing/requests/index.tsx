import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { RequestsPage } from "@/features/purchasing/pages/RequestsPage";

export const Route = createFileRoute("/_authenticated/purchasing/requests/")({
  beforeLoad: guard("purchaseRequests"),
  component: RequestsPage,
});
