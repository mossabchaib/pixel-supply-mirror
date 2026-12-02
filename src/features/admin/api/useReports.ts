import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type OrderLite = Pick<
  Database["public"]["Tables"]["orders"]["Row"],
  "id" | "status" | "branch_id" | "created_at"
>;

const PAGE = 1000;

/** Loads every order (id, status, branch, date) in pages of 1000 so counts are never truncated. */
export function useOrdersSummary() {
  return useQuery({
    queryKey: ["admin", "reports", "orders"],
    queryFn: async (): Promise<OrderLite[]> => {
      const all: OrderLite[] = [];
      for (let i = 0; i < 100; i++) {
        const { data, error } = await supabase
          .from("orders")
          .select("id,status,branch_id,created_at")
          .order("created_at", { ascending: false })
          .order("id")
          .range(i * PAGE, i * PAGE + PAGE - 1);
        if (error) throw error;
        all.push(...data);
        if (data.length < PAGE) break;
      }
      return all;
    },
  });
}

export type ActivityRow = Database["public"]["Tables"]["activity_log"]["Row"] & {
  profiles: { full_name: string } | null;
};

/** Latest 500 activity entries (admin-only via RLS), joined with the user's name. */
export function useActivityLog() {
  return useQuery({
    queryKey: ["admin", "activity"],
    queryFn: async (): Promise<ActivityRow[]> => {
      const { data, error } = await supabase
        .from("activity_log")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return data as ActivityRow[];
    },
  });
}
