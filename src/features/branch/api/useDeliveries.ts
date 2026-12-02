import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TFunction } from "i18next";
import { supabase } from "@/integrations/supabase/client";

export const branchKeys = {
  all: ["branch"] as const,
  deliveries: ["branch", "delivery_notes"] as const,
  drivers: ["branch", "drivers"] as const,
};

/** Delivery notes visible to the viewer (RLS limits a branch manager to notes of their own branch). */
export async function fetchDeliveries() {
  const { data, error } = await supabase
    .from("delivery_notes")
    .select(
      `*,
       driver:profiles!delivery_notes_driver_id_fkey(full_name, phone),
       orders(id, order_number, notes, created_at, branches(name, address, phone),
         order_items(id, requested_qty, available_qty, products(name, sku, unit)))`,
    )
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return data;
}

export type DeliveryRow = Awaited<ReturnType<typeof fetchDeliveries>>[number];

export function useDeliveriesOptions() {
  return { queryKey: branchKeys.deliveries, queryFn: fetchDeliveries };
}

export function useDeliveries() {
  return useQuery(useDeliveriesOptions());
}

/** Active profiles whose role is "driver". user_roles has no FK to profiles, so this takes two queries. */
export function useDrivers(enabled: boolean) {
  return useQuery({
    queryKey: branchKeys.drivers,
    enabled,
    queryFn: async () => {
      const roles = await supabase.from("user_roles").select("user_id").eq("role", "driver");
      if (roles.error) throw roles.error;
      const ids = roles.data.map((row) => row.user_id);
      if (!ids.length) return [];
      const profiles = await supabase
        .from("profiles")
        .select("id, full_name, phone")
        .in("id", ids)
        .eq("is_active", true)
        .order("full_name");
      if (profiles.error) throw profiles.error;
      return profiles.data;
    },
  });
}

export type BranchErrorCode = "denied" | "status_changed";

export class BranchError extends Error {
  constructor(public readonly code: BranchErrorCode) {
    super(code);
    this.name = "BranchError";
  }
}

export function branchErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof BranchError && error.code === "status_changed") {
    return t("branch.errors.statusChanged");
  }
  if (error instanceof BranchError) {
    return t("branch.errors.denied");
  }
  return t("branch.errors.generic");
}

/**
 * Approves a delivery note and assigns the driver in one step (status -> "assigned").
 * Only touches delivery_notes: a branch manager cannot update orders under the current RLS.
 */
export function useApproveDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, driverId }: { id: string; driverId: string }) => {
      const { data, error } = await supabase
        .from("delivery_notes")
        .update({ driver_id: driverId, status: "assigned" })
        .eq("id", id)
        .in("status", ["pending", "approved"])
        .select("id");
      if (error) throw error;
      if (!data?.length) {
        // 0 rows: the note moved on, or RLS does not allow this user to update it.
        const { data: current } = await supabase
          .from("delivery_notes")
          .select("status")
          .eq("id", id)
          .maybeSingle();
        const open = current && (current.status === "pending" || current.status === "approved");
        throw new BranchError(current && !open ? "status_changed" : "denied");
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: branchKeys.all }),
  });
}
