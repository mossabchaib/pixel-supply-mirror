import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DriverDeliveryDetailsPage } from "@/features/driver/pages/DriverDeliveryDetailsPage";

export const Route = createFileRoute("/_authenticated/driver/deliveries/$id")({
  beforeLoad: guard("driverDeliveryDetails"),
  component: DriverDeliveryDetailsPage,
});
