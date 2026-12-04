import { t as supabase } from "./client-CYrU9eYM.mjs";
import { n as isWebRole } from "./access-D6WeMyeQ.mjs";
import { n as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/viewer-jmYaze_W.js
var viewerOptions = (userId, email) => queryOptions({
	queryKey: ["viewer", userId],
	staleTime: 3e4,
	queryFn: async () => {
		const [p, r] = await Promise.all([supabase.from("profiles").select("*").eq("id", userId).single(), supabase.from("user_roles").select("role").eq("user_id", userId).single()]);
		if (p.error || r.error || !p.data?.is_active || !r.data || !isWebRole(r.data.role)) throw new Error("auth.blocked");
		return {
			userId,
			email,
			role: r.data.role,
			profile: p.data
		};
	}
});
//#endregion
export { viewerOptions as t };
