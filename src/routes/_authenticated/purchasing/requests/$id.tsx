import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { RequestDetailsPage } from "@/features/purchasing/pages/RequestDetailsPage";

export const Route = createFileRoute("/_authenticated/purchasing/requests/$id")({
  beforeLoad: guard("purchaseDetails"),
  component: RequestDetailsPage,
});
