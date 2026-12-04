import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DriverDeliveriesPage } from "@/features/driver/pages/DriverDeliveriesPage";

export const Route = createFileRoute("/_authenticated/driver/deliveries/")({
  beforeLoad: guard("driverDeliveries"),
  component: DriverDeliveriesPage,
});
