import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DeliveryNotesPage } from "@/features/warehouse/pages/DeliveryNotesPage";

export const Route = createFileRoute("/_authenticated/warehouse/delivery-notes")({
  beforeLoad: guard("deliveryNotes"),
  component: DeliveryNotesPage,
});
