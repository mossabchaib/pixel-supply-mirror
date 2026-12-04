import { createFileRoute, redirect } from "@tanstack/react-router";
import { guard } from "@/lib/guards";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";

export const Route = createFileRoute("/_authenticated/dashboard")({
  beforeLoad: (args) => {
    // Login always lands on /dashboard first: drivers go straight to their deliveries.
    // This check must come BEFORE guard(), because guard() redirects to /dashboard (would loop).
    if (args.context.viewer.role === "driver") {
      throw redirect({ to: "/driver/deliveries" });
    }
    return guard("dashboard")(args);
  },
  component: DashboardPage,
});
