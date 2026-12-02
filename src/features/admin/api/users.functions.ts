// Server functions for user management. Browser clients cannot create auth users or change
// role / branch / is_active (RLS), so these run on the server with the service-role client.
// SECURITY: every handler is behind requireSupabaseAuth AND an explicit admin check.
// The service-role client is imported dynamically inside handlers so it never ships to the browser.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import i18n from "@/lib/i18n";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

console.log("[users.functions] FILE LOADED");

export type AdminUser = {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  branch_id: string | null;
  is_active: boolean;
  role: Database["public"]["Enums"]["user_role"] | null;
};

/* ------------------------------------------------------------------ */
/* Schemas                                                             */
/* ------------------------------------------------------------------ */

// FIX: z.string().uuid() يرفض معرّفات مثل a1000000-0000-0000-0000-000000000002
// لذلك نستخدم regex يقبل أي شكل 8-4-4-4-12 (يعمل مع zod v3 و v4).
const uuidLike = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/, "Invalid id format");

const roleSchema = z.enum([
  "admin",
  "office_employee",
  "warehouse_manager",
  "purchasing_officer",
  "branch_manager",
  "driver",
]);
const optionalText = z.string().trim().max(40).nullable();
const branchSchema = uuidLike.nullable();

const createUserSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(8).max(72),
  full_name: z.string().trim().min(1).max(120),
  phone: optionalText,
  role: roleSchema,
  branch_id: branchSchema,
});

const updateUserSchema = z.object({
  id: uuidLike,
  full_name: z.string().trim().min(1).max(120),
  phone: optionalText,
  role: roleSchema,
  branch_id: branchSchema,
  is_active: z.boolean(),
});

const setActiveSchema = z.object({ id: uuidLike, is_active: z.boolean() });

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

/** Validator wrapper: logs the raw input and the exact zod issues if validation fails. */
function validate<T>(name: string, schema: z.ZodType<T>) {
  return (raw: unknown): T => {
    // لا نطبع كلمة السر
    const safeRaw =
      raw && typeof raw === "object" ? { ...(raw as Record<string, unknown>), password: "***" } : raw;
    console.log(`[${name}] raw input:`, safeRaw);
    const result = schema.safeParse(raw);
    if (!result.success) {
      console.error(
        `[${name}] VALIDATION FAILED:`,
        JSON.stringify(result.error.issues, null, 2),
      );
      throw result.error;
    }
    console.log(`[${name}] validation OK`);
    return result.data;
  };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

async function assertAdmin(supabase: SupabaseClient<Database>, userId: string) {
  console.log("[assertAdmin] checking user:", userId);
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  console.log("[assertAdmin] rpc result:", { data, error });
  if (error) {
    console.error("[assertAdmin] rpc error:", error);
    throw new Error(i18n.t("admin.users.errors.unauthorized"));
  }
  if (data !== true) {
    console.warn("[assertAdmin] user is NOT admin:", userId);
    throw new Error(i18n.t("admin.users.errors.unauthorized"));
  }
  console.log("[assertAdmin] OK");
}

type AdminClient = (typeof import("@/integrations/supabase/client.server"))["supabaseAdmin"];

/** user_roles has no guaranteed unique(user_id): update the existing row, otherwise insert. */
async function setRole(admin: AdminClient, userId: string, role: AdminUser["role"] & string) {
  console.log("[setRole] start", { userId, role });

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
      const del = await admin
        .from("user_roles")
        .delete()
        .in(
          "id",
          extra.map((r) => r.id),
        );
      if (del.error) console.error("[setRole] delete extra error:", del.error);
    }
  } else {
    const ins = await admin.from("user_roles").insert({ user_id: userId, role });
    if (ins.error) {
      console.error("[setRole] insert error:", ins.error);
      throw ins.error;
    }
    console.log("[setRole] role inserted");
  }
  console.log("[setRole] done");
}

function authMessage(message?: string) {
  console.log("[authMessage] original message:", message);
  if (message && /already|registered|exists/i.test(message))
    return i18n.t("admin.users.errors.emailTaken");
  if (message && /password/i.test(message)) return i18n.t("admin.users.errors.passwordInvalid");
  return i18n.t("admin.users.errors.createFailed");
}

/* ------------------------------------------------------------------ */
/* listUsers                                                           */
/* ------------------------------------------------------------------ */

export const listUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminUser[]> => {
    console.log("[listUsers] start, by:", context.userId);
    await assertAdmin(context.supabase, context.userId);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    console.log("[listUsers] admin client loaded");

    const [profiles, roles] = await Promise.all([
      supabaseAdmin.from("profiles").select("*").limit(10000),
      supabaseAdmin.from("user_roles").select("user_id, role").limit(10000),
    ]);

    if (profiles.error) {
      console.error("[listUsers] profiles error:", profiles.error);
      throw profiles.error;
    }
    if (roles.error) {
      console.error("[listUsers] user_roles error:", roles.error);
      throw roles.error;
    }
    console.log("[listUsers] profiles:", profiles.data.length, "roles:", roles.data.length);

    const emails = new Map<string, string>();
    const perPage = 1000;
    for (let page = 1; page <= 50; page++) {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage });
      if (error) {
        console.error("[listUsers] auth listUsers error:", error);
        throw new Error(i18n.t("admin.users.errors.loadFailed"));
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
      role: roleByUser.get(p.id) ?? null,
    }));
    console.log("[listUsers] success, returning:", result.length);
    return result;
  });

/* ------------------------------------------------------------------ */
/* createUser                                                          */
/* ------------------------------------------------------------------ */

export const createUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(validate("createUser", createUserSchema))
  .handler(async ({ context, data }) => {
    console.log("[createUser] handler start", {
      email: data.email,
      role: data.role,
      branch_id: data.branch_id,
      by: context.userId,
    });

    await assertAdmin(context.supabase, context.userId);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    console.log("[createUser] admin client loaded");

    const created = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name },
    });
    if (created.error || !created.data.user) {
      console.error("[createUser] auth.createUser error:", created.error);
      throw new Error(authMessage(created.error?.message));
    }
    const id = created.data.user.id;
    console.log("[createUser] auth user created:", id);

    try {
      await setRole(supabaseAdmin, id, data.role);

      // The profile row is created by the create_user_profile trigger; fill in the rest.
      const prof = await supabaseAdmin
        .from("profiles")
        .update({
          full_name: data.full_name,
          phone: data.phone || null,
          branch_id: data.branch_id,
          is_active: true,
        })
        .eq("id", id)
        .select("id");
      if (prof.error) {
        console.error("[createUser] profiles update error:", prof.error);
        throw prof.error;
      }
      console.log("[createUser] profiles rows updated:", prof.data?.length);
      // إذا كانت 0 فالـ trigger لم ينشئ صف profile
      if (!prof.data || prof.data.length === 0) {
        throw new Error("profile row not found (trigger create_user_profile missing?)");
      }
    } catch (e) {
      console.error("[createUser] failed after auth create, rolling back:", e);
      const del = await supabaseAdmin.auth.admin.deleteUser(id);
      if (del.error) console.error("[createUser] rollback error:", del.error);
      else console.log("[createUser] rollback done");
      throw new Error(i18n.t("admin.users.errors.createFailed"));
    }

    console.log("[createUser] SUCCESS:", id);
    return { id };
  });

/* ------------------------------------------------------------------ */
/* updateUser                                                          */
/* ------------------------------------------------------------------ */

export const updateUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(validate("updateUser", updateUserSchema))
  .handler(async ({ context, data }) => {
    console.log("[updateUser] handler start", { ...data, by: context.userId });

    await assertAdmin(context.supabase, context.userId);

    if (data.id === context.userId && (data.role !== "admin" || !data.is_active)) {
      console.warn("[updateUser] blocked: admin cannot demote/deactivate self");
      throw new Error(i18n.t("admin.users.errors.selfRestricted"));
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    console.log("[updateUser] admin client loaded");

    try {
      await setRole(supabaseAdmin, data.id, data.role);

      const prof = await supabaseAdmin
        .from("profiles")
        .update({
          full_name: data.full_name,
          phone: data.phone || null,
          branch_id: data.branch_id,
          is_active: data.is_active,
        })
        .eq("id", data.id)
        .select("id");
      if (prof.error) {
        console.error("[updateUser] profiles update error:", prof.error);
        throw prof.error;
      }
      console.log("[updateUser] profiles rows updated:", prof.data?.length);
      if (!prof.data || prof.data.length === 0) {
        throw new Error("profile row not found for id " + data.id);
      }
    } catch (e) {
      console.error("[updateUser] FAILED:", e);
      throw new Error(i18n.t("admin.users.errors.updateFailed"));
    }

    console.log("[updateUser] SUCCESS:", data.id);
    return { id: data.id };
  });

/* ------------------------------------------------------------------ */
/* setUserActive                                                       */
/* ------------------------------------------------------------------ */

export const setUserActive = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(validate("setUserActive", setActiveSchema))
  .handler(async ({ context, data }) => {
    console.log("[setUserActive] handler start", { ...data, by: context.userId });

    await assertAdmin(context.supabase, context.userId);

    if (data.id === context.userId && !data.is_active) {
      console.warn("[setUserActive] blocked: admin cannot deactivate self");
      throw new Error(i18n.t("admin.users.errors.selfDeactivate"));
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("profiles")
      .update({ is_active: data.is_active })
      .eq("id", data.id)
      .select("id");
    if (error) {
      console.error("[setUserActive] update error:", error);
      throw new Error(i18n.t("admin.users.errors.statusUpdateFailed"));
    }
    console.log("[setUserActive] rows updated:", rows?.length);
    if (!rows || rows.length === 0) {
      console.error("[setUserActive] no profile row found for id:", data.id);
      throw new Error(i18n.t("admin.users.errors.statusUpdateFailed"));
    }

    console.log("[setUserActive] SUCCESS:", data.id);
    return { id: data.id };
  });