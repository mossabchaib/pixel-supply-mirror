<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Foundation architecture
- Keep TanStack Start file routes as thin adapters to feature-owned page modules; the template runtime requires file-based routing rather than React Router.
- Keep route permissions in `src/config/access.ts` and sidebar entries in `src/config/navigation.ts`; both consume the same role list to prevent mismatches.
- Store roles only in protected `user_roles`, not profiles or user-editable metadata, to prevent privilege escalation.
- Use one managed authenticated layout for session access and a child RoleRoute for permissions; database RLS independently enforces access.
- Keep shared presentation in `src/components/shared`, layout in `src/components/layout`, and each feature's pages/components/hooks/api isolated for parallel development.
- Keep locale resources and semantic design tokens centralized; feature modules consume keys and shared components without redefining the system.
- Provision demo auth accounts out of band with the privileged Auth API; never embed their passwords or a privileged client in frontend source.
