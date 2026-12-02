import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Branch = Database["public"]["Tables"]["branches"]["Row"];
export type BranchInput = {
  name: string;
  address: string | null;
  phone: string | null;
  is_active: boolean;
};

/** Branches are few: load them all (ordered by name). Same {rows,total} shape as the original stub. */
export function useBranchesOptions() {
  return queryOptions({
    queryKey: ["admin", "branches"],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from("branches")
        .select("*", { count: "exact" })
        .order("name")
        .limit(1000);
      if (error) throw error;
      return { rows: data, total: count ?? data.length };
    },
  });
}

export function useBranches() {
  return useQuery(useBranchesOptions());
}

/** Insert (no id) or update (with id) a branch. RLS (branches_admin) restricts this to admins. */
export function useSaveBranch() {
  const qc = useQueryClient();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: async ({ id, values }: { id?: string | undefined; values: BranchInput }) => {
      const { error } = id
        ? await supabase.from("branches").update(values).eq("id", id)
        : await supabase.from("branches").insert(values);
      if (error) throw error;
    },
    onSuccess: (_d, v) => {
      toast.success(
        v.id
          ? t("admin.branches.toast.updated")
          : t("admin.branches.toast.created"),
      );
      void qc.invalidateQueries({ queryKey: ["admin", "branches"] });
    },
    onError: () =>
      toast.error(
        t("admin.branches.toast.saveFailed"),
      ),
  });
}

export function useToggleBranch() {
  const qc = useQueryClient();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { error } = await supabase.from("branches").update({ is_active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: (_d, v) => {
      toast.success(
        v.is_active
          ? t("admin.branches.toast.activated")
          : t("admin.branches.toast.deactivated"),
      );
      void qc.invalidateQueries({ queryKey: ["admin", "branches"] });
    },
    onError: () =>
      toast.error(
        t("admin.branches.toast.saveFailed"),
      ),
  });
}
