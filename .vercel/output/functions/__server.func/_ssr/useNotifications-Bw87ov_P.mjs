import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useNotifications-Bw87ov_P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useNotifications(userId) {
	return useQuery({
		queryKey: ["notifications", userId],
		queryFn: async () => {
			const { data, error } = await supabase.from("notifications").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(100);
			if (error) throw error;
			return data;
		}
	});
}
function useUnreadCount(userId) {
	return useQuery({
		queryKey: [
			"notifications",
			"unread",
			userId
		],
		queryFn: async () => {
			const { count, error } = await supabase.from("notifications").select("id", {
				count: "exact",
				head: true
			}).eq("user_id", userId).eq("is_read", false);
			if (error) throw error;
			return count ?? 0;
		}
	});
}
function useMarkRead(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			let q = supabase.from("notifications").update({ is_read: true }).eq("user_id", userId);
			if (id) q = q.eq("id", id);
			const { error } = await q;
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] })
	});
}
/** Refreshes notifications instantly when a new one is inserted for this user. */
function useNotificationsRealtime(userId) {
	const qc = useQueryClient();
	(0, import_react.useEffect)(() => {
		const channel = supabase.channel(`notifications-${userId}-${Math.random().toString(36).slice(2)}`).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "notifications",
			filter: `user_id=eq.${userId}`
		}, () => qc.invalidateQueries({ queryKey: ["notifications"] })).subscribe();
		return () => {
			supabase.removeChannel(channel);
		};
	}, [userId, qc]);
}
//#endregion
export { useUnreadCount as i, useNotifications as n, useNotificationsRealtime as r, useMarkRead as t };
