import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-2udDiHDd.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rHPtlDg.mjs";
import { i as string, n as boolean, r as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/users.functions-BGXa1ueb.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
console.log("[users.functions] FILE LOADED");
var uuidLike = string().regex(/^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/, "Invalid id format");
var roleSchema = _enum([
	"admin",
	"office_employee",
	"warehouse_manager",
	"purchasing_officer",
	"branch_manager",
	"driver"
]);
var optionalText = string().trim().max(40).nullable();
var branchSchema = uuidLike.nullable();
var createUserSchema = object({
	email: string().trim().toLowerCase().email().max(254),
	password: string().min(8).max(72),
	full_name: string().trim().min(1).max(120),
	phone: optionalText,
	role: roleSchema,
	branch_id: branchSchema
});
var updateUserSchema = object({
	id: uuidLike,
	full_name: string().trim().min(1).max(120),
	phone: optionalText,
	role: roleSchema,
	branch_id: branchSchema,
	is_active: boolean()
});
var setActiveSchema = object({
	id: uuidLike,
	is_active: boolean()
});
/** Validator wrapper: logs the raw input and the exact zod issues if validation fails. */
function validate(name, schema) {
	return (raw) => {
		const safeRaw = raw && typeof raw === "object" ? {
			...raw,
			password: "***"
		} : raw;
		console.log(`[${name}] raw input:`, safeRaw);
		const result = schema.safeParse(raw);
		if (!result.success) {
			console.error(`[${name}] VALIDATION FAILED:`, JSON.stringify(result.error.issues, null, 2));
			throw result.error;
		}
		console.log(`[${name}] validation OK`);
		return result.data;
	};
}
async function assertAdmin(supabase, userId) {
	console.log("[assertAdmin] checking user:", userId);
	const { data, error } = await supabase.rpc("has_role", {
		_user_id: userId,
		_role: "admin"
	});
	console.log("[assertAdmin] rpc result:", {
		data,
		error
	});
	if (error) {
		console.error("[assertAdmin] rpc error:", error);
		throw new Error(i18n_default.t("admin.users.errors.unauthorized"));
	}
	if (data !== true) {
		console.warn("[assertAdmin] user is NOT admin:", userId);
		throw new Error(i18n_default.t("admin.users.errors.unauthorized"));
	}
	console.log("[assertAdmin] OK");
}
/** user_roles has no guaranteed unique(user_id): update the existing row, otherwise insert. */
async function setRole(admin, userId, role) {
	console.log("[setRole] start", {
		userId,
		role
	});
	const existing = await admin.from("user_roles").select("id").eq("user_id", userId);
	if (existing.error) {
		console.error("[setRole] select error:", existing.error);
		throw existing.error;
	}
	console.log("[setRole] existing rows:", existing.data.length);
	if (existing.data.length > 0) {
		const [first, ...extra] = existing.data;
		if (!first) return;
		const upd = await admin.from("user_roles").update({ role }).eq("id", first.id);
		if (upd.error) {
			console.error("[setRole] update error:", upd.error);
			throw upd.error;
		}
		console.log("[setRole] role updated on row:", first.id);
		if (extra.length) {
			console.log("[setRole] deleting extra rows:", extra.length);
			const del = await admin.from("user_roles").delete().in("id", extra.map((r) => r.id));
			if (del.error) console.error("[setRole] delete extra error:", del.error);
		}
	} else {
		const ins = await admin.from("user_roles").insert({
			user_id: userId,
			role
		});
		if (ins.error) {
			console.error("[setRole] insert error:", ins.error);
			throw ins.error;
		}
		console.log("[setRole] role inserted");
	}
	console.log("[setRole] done");
}
function authMessage(message) {
	console.log("[authMessage] original message:", message);
	if (message && /already|registered|exists/i.test(message)) return i18n_default.t("admin.users.errors.emailTaken");
	if (message && /password/i.test(message)) return i18n_default.t("admin.users.errors.passwordInvalid");
	return i18n_default.t("admin.users.errors.createFailed");
}
var listUsers_createServerFn_handler = createServerRpc({
	id: "fec7c95ddf61a54ebf24c4fa99c4bff2b09e98a22d69c820d5d8cba5fe5e1348",
	name: "listUsers",
	filename: "src/features/admin/api/users.functions.ts"
}, (opts) => listUsers.__executeServer(opts));
var listUsers = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listUsers_createServerFn_handler, async ({ context }) => {
	console.log("[listUsers] start, by:", context.userId);
	await assertAdmin(context.supabase, context.userId);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	console.log("[listUsers] admin client loaded");
	const [profiles, roles] = await Promise.all([supabaseAdmin.from("profiles").select("*").limit(1e4), supabaseAdmin.from("user_roles").select("user_id, role").limit(1e4)]);
	if (profiles.error) {
		console.error("[listUsers] profiles error:", profiles.error);
		throw profiles.error;
	}
	if (roles.error) {
		console.error("[listUsers] user_roles error:", roles.error);
		throw roles.error;
	}
	console.log("[listUsers] profiles:", profiles.data.length, "roles:", roles.data.length);
	const emails = /* @__PURE__ */ new Map();
	const perPage = 1e3;
	for (let page = 1; page <= 50; page++) {
		const { data, error } = await supabaseAdmin.auth.admin.listUsers({
			page,
			perPage
		});
		if (error) {
			console.error("[listUsers] auth listUsers error:", error);
			throw new Error(i18n_default.t("admin.users.errors.loadFailed"));
		}
		console.log(`[listUsers] auth page ${page}: ${data.users.length} users`);
		for (const u of data.users) emails.set(u.id, u.email ?? "");
		if (data.users.length < perPage) break;
	}
	const roleByUser = new Map(roles.data.map((r) => [r.user_id, r.role]));
	const result = profiles.data.map((p) => ({
		id: p.id,
		email: emails.get(p.id) ?? "",
		full_name: p.full_name,
		phone: p.phone,
		branch_id: p.branch_id,
		is_active: p.is_active,
		role: roleByUser.get(p.id) ?? null
	}));
	console.log("[listUsers] success, returning:", result.length);
	return result;
});
var createUser_createServerFn_handler = createServerRpc({
	id: "52e9a5cd45511f72db355015d0931881cdab168a1d2650a7403de4b1260a79e8",
	name: "createUser",
	filename: "src/features/admin/api/users.functions.ts"
}, (opts) => createUser.__executeServer(opts));
var createUser = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("createUser", createUserSchema)).handler(createUser_createServerFn_handler, async ({ context, data }) => {
	console.log("[createUser] handler start", {
		email: data.email,
		role: data.role,
		branch_id: data.branch_id,
		by: context.userId
	});
	await assertAdmin(context.supabase, context.userId);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	console.log("[createUser] admin client loaded");
	const created = await supabaseAdmin.auth.admin.createUser({
		email: data.email,
		password: data.password,
		email_confirm: true,
		user_metadata: { full_name: data.full_name }
	});
	if (created.error || !created.data.user) {
		console.error("[createUser] auth.createUser error:", created.error);
		throw new Error(authMessage(created.error?.message));
	}
	const id = created.data.user.id;
	console.log("[createUser] auth user created:", id);
	try {
		await setRole(supabaseAdmin, id, data.role);
		const prof = await supabaseAdmin.from("profiles").update({
			full_name: data.full_name,
			phone: data.phone || null,
			branch_id: data.branch_id,
			is_active: true
		}).eq("id", id).select("id");
		if (prof.error) {
			console.error("[createUser] profiles update error:", prof.error);
			throw prof.error;
		}
		console.log("[createUser] profiles rows updated:", prof.data?.length);
		if (!prof.data || prof.data.length === 0) throw new Error("profile row not found (trigger create_user_profile missing?)");
	} catch (e) {
		console.error("[createUser] failed after auth create, rolling back:", e);
		const del = await supabaseAdmin.auth.admin.deleteUser(id);
		if (del.error) console.error("[createUser] rollback error:", del.error);
		else console.log("[createUser] rollback done");
		throw new Error(i18n_default.t("admin.users.errors.createFailed"));
	}
	console.log("[createUser] SUCCESS:", id);
	return { id };
});
var updateUser_createServerFn_handler = createServerRpc({
	id: "39be6dcdc2b003c6c3a1025c7441e83370e8c42bce7aa3bf00815ea320631230",
	name: "updateUser",
	filename: "src/features/admin/api/users.functions.ts"
}, (opts) => updateUser.__executeServer(opts));
var updateUser = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("updateUser", updateUserSchema)).handler(updateUser_createServerFn_handler, async ({ context, data }) => {
	console.log("[updateUser] handler start", {
		...data,
		by: context.userId
	});
	await assertAdmin(context.supabase, context.userId);
	if (data.id === context.userId && (data.role !== "admin" || !data.is_active)) {
		console.warn("[updateUser] blocked: admin cannot demote/deactivate self");
		throw new Error(i18n_default.t("admin.users.errors.selfRestricted"));
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	console.log("[updateUser] admin client loaded");
	try {
		await setRole(supabaseAdmin, data.id, data.role);
		const prof = await supabaseAdmin.from("profiles").update({
			full_name: data.full_name,
			phone: data.phone || null,
			branch_id: data.branch_id,
			is_active: data.is_active
		}).eq("id", data.id).select("id");
		if (prof.error) {
			console.error("[updateUser] profiles update error:", prof.error);
			throw prof.error;
		}
		console.log("[updateUser] profiles rows updated:", prof.data?.length);
		if (!prof.data || prof.data.length === 0) throw new Error("profile row not found for id " + data.id);
	} catch (e) {
		console.error("[updateUser] FAILED:", e);
		throw new Error(i18n_default.t("admin.users.errors.updateFailed"));
	}
	console.log("[updateUser] SUCCESS:", data.id);
	return { id: data.id };
});
var setUserActive_createServerFn_handler = createServerRpc({
	id: "1c4cdb0f595774763ae452848ac2e4703dd93aa3f51ec206523cabf0eca7c2a7",
	name: "setUserActive",
	filename: "src/features/admin/api/users.functions.ts"
}, (opts) => setUserActive.__executeServer(opts));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(validate("setUserActive", setActiveSchema)).handler(setUserActive_createServerFn_handler, async ({ context, data }) => {
	console.log("[setUserActive] handler start", {
		...data,
		by: context.userId
	});
	await assertAdmin(context.supabase, context.userId);
	if (data.id === context.userId && !data.is_active) {
		console.warn("[setUserActive] blocked: admin cannot deactivate self");
		throw new Error(i18n_default.t("admin.users.errors.selfDeactivate"));
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: rows, error } = await supabaseAdmin.from("profiles").update({ is_active: data.is_active }).eq("id", data.id).select("id");
	if (error) {
		console.error("[setUserActive] update error:", error);
		throw new Error(i18n_default.t("admin.users.errors.statusUpdateFailed"));
	}
	console.log("[setUserActive] rows updated:", rows?.length);
	if (!rows || rows.length === 0) {
		console.error("[setUserActive] no profile row found for id:", data.id);
		throw new Error(i18n_default.t("admin.users.errors.statusUpdateFailed"));
	}
	console.log("[setUserActive] SUCCESS:", data.id);
	return { id: data.id };
});
//#endregion
export { createUser_createServerFn_handler, listUsers_createServerFn_handler, setUserActive_createServerFn_handler, updateUser_createServerFn_handler };
