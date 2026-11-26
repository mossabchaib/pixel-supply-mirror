import { createFileRoute } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { UsersPage } from "@/features/admin/pages/UsersPage";

export const Route = createFileRoute("/_authenticated/admin/users")({
  beforeLoad: guard("users"),
  component: UsersPage,
});
