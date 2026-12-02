# Smart Supply Chain Platform (Arabic RTL web app)

The foundation is built and working. Each developer builds ONLY their assigned feature pages, in the same design as the rest of the app.

## Stack
TanStack Start + TanStack Router (file routes), React 19, TypeScript, Tailwind v4, shadcn/ui, TanStack Query, Supabase (Postgres + RLS + Realtime), react-i18next. UI language: Arabic, RTL.

## Read first (before writing any code)
- `src/components/shared/*` (DataTable, FormModal, ConfirmDialog, StatusBadge, StatCard, PageHeader, EmptyState, LoadingSkeleton, OrderTimeline, status.ts): reuse them and check their props.
- `src/components/layout/*`, `src/components/ui/*`
- `src/config/access.ts`, `src/config/navigation.ts`, `src/routes.tsx`, `src/lib/guards.ts`
- `src/features/auth/api/viewer.ts` and `hooks/useViewer.ts` (current user and role)
- `src/features/notifications/*` = example of a finished feature (api hook + page)
- `src/integrations/supabase/types.ts` and `supabase/migrations/*.sql` (tables, enums, RLS policies, triggers)
- Your own folder `src/features/<name>/` (placeholders and api stubs already exist)

## Strict rules
1. Edit ONLY files inside your own feature folder(s) given in your task.
2. NEVER modify: `src/components/shared`, `src/components/layout`, `src/components/ui`, `src/config`, `src/lib`, `src/routes`, `src/routes.tsx`, `src/integrations`, `supabase/migrations`, `src/styles.css`, `package.json`. If a change is needed there, STOP and tell the user exactly what and why.
3. Routes already exist in `src/routes/_authenticated/` and render your page components. Keep the exported component names unchanged.
4. Same design everywhere: use shared components and Tailwind theme tokens (bg-background, text-muted-foreground, bg-primary...). No hardcoded colors, no new UI libraries, no custom CSS, no new npm packages.
5. All text in Arabic. Use `t('key', { defaultValue: 'نص عربي' })` so `ar.json` never needs editing. Use StatusBadge for every status.
6. Data: Supabase calls + TanStack Query hooks live in your feature's `api/` folder (queryKey prefixed with the feature name). Always handle loading (LoadingSkeleton), empty (EmptyState) and error states. Use sonner toast for success/error messages.
7. Never bypass RLS. Never use the service_role key. Do not change the database schema; if a column or function is missing, tell the user.
8. Order flow: draft -> sent -> under_review -> (approved | awaiting_purchase | rejected) -> preparing -> ready_for_delivery -> assigned_to_driver -> in_delivery -> delivered. Only change statuses your role is allowed to change (check RLS policies).
9. Work only in your git branch `feature/<name>`. Commit small and often. Never touch other branches and never push to main.
10. Done = `npx tsc --noEmit` shows 0 errors and the pages work in `npm run dev`. Then summarize what you built and any issue found.

## Business flow (context)
Office employee creates an order (items + quantities) and sends it. Warehouse manager checks stock: if everything is available, approves, prepares, creates a delivery note (BL) and sends it to the branch manager; if items are missing, creates a purchase request. Purchasing officer records purchased quantities and unit prices and updates stock, then the warehouse manager continues preparing. Branch manager reviews the delivery note, selects a driver (profile with role driver), approves, and can print the BL. The driver (mobile app, not part of this web app) delivers and confirms, and the order becomes delivered. Admin manages users/branches and monitors everything.

## Demo accounts
`<role>@demo.smart-supply.example` where role = admin, office_employee, warehouse_manager, purchasing_officer, branch_manager. Ask the user for the password.
