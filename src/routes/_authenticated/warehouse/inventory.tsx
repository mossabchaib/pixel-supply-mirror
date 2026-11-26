import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { InventoryPage } from "@/features/warehouse/pages/InventoryPage";

export const Route = createFileRoute("/_authenticated/warehouse/inventory")({
  beforeLoad: guard("inventory"),
  component: InventoryPage,
});
