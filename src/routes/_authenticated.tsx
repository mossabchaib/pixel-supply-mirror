import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { viewerOptions } from "@/features/auth/api/viewer";
import { AppLayout } from "@/components/layout/AppLayout";

// Pathless layout route: every page inside src/routes/_authenticated/ requires a logged-in web user.
// ssr:false because the Supabase session lives in the browser.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ context }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) throw redirect({ to: "/login" });
    try {
      const viewer = await context.queryClient.ensureQueryData(
        viewerOptions(session.user.id, session.user.email ?? ""),
      );
      return { viewer };
    } catch {
      await supabase.auth.signOut();
      throw redirect({ to: "/login" });
    }
  },
  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});
