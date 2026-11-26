import { redirect } from '@tanstack/react-router';
import { routeDefinitions, type PageKey } from '@/routes';
import { canAccess } from '@/config/access';
import type { Viewer } from '@/features/auth/api/viewer';

/** Use in a route: beforeLoad: guard('users'). Redirects to /dashboard if the role is not allowed. */
export const guard =
  (page: PageKey) =>
  ({ context }: { context: { viewer: Viewer } }) => {
    if (!canAccess(context.viewer.role, routeDefinitions[page].roles)) {
      throw redirect({ to: '/dashboard' });
    }
  };
