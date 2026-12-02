import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TFunction } from "i18next";
import { supabase } from "@/integrations/supabase/client";
import { purchasingKeys } from "./usePurchaseRequests";

export type PurchasingErrorCode =
  | "denied" // RLS filtered the row: this role is not allowed to write it
  | "status_changed"; // the request is no longer in the status this action needs

export class PurchasingError extends Error {
  constructor(public readonly code: PurchasingErrorCode) {
    super(code);
    this.name = "PurchasingError";
  }
}

export function purchasingErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof PurchasingError) {
    if (error.code === "status_changed") {
      return t("purchasing.errors.statusChanged");
    }
    return t("purchasing.errors.denied");
  }
  return t("purchasing.errors.generic");
}

export type PurchaseLine = {
  id: string;
  product_id: string;
  purchased_qty: number;
  unit_price: number | null;
};

/** Time given to the stock trigger before the stock quantities are fetched again. */
const STOCK_REFETCH_DELAY_MS = 1000;

type OpenStatus = "pending" | "in_progress";

async function currentStatus(requestId: string) {
  const { data, error } = await supabase
    .from("purchase_requests")
    .select("status")
    .eq("id", requestId)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new PurchasingError("denied");
  return data.status;
}

async function assertOpen(requestId: string): Promise<OpenStatus> {
  const status = await currentStatus(requestId);
  if (status !== "pending" && status !== "in_progress") throw new PurchasingError("status_changed");
  return status;
}

async function saveItems(lines: PurchaseLine[]) {
  const results = await Promise.all(
    lines.map((line) =>
      supabase
        .from("purchase_request_items")
        .update({ purchased_qty: line.purchased_qty, unit_price: line.unit_price })
        .eq("id", line.id)
        .select("id"),
    ),
  );
  for (const result of results) {
    if (result.error) throw result.error;
    if (!result.data?.length) throw new PurchasingError("denied");
  }
}

/** Conditional status change: only applies when the request is currently in one of the `from` statuses. */
async function setStatus(
  requestId: string,
  to: "in_progress" | "purchased" | "cancelled",
  from: readonly OpenStatus[],
) {
  const { data, error } = await supabase
    .from("purchase_requests")
    .update({ status: to })
    .eq("id", requestId)
    .in("status", [...from])
    .select("id");
  if (error) throw error;
  if (!data?.length) throw new PurchasingError("status_changed");
}

/** Saves the quantities/prices typed so far and moves the request to "in progress". */
export function useSavePurchaseProgress(requestId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (lines: PurchaseLine[]) => {
      const status = await assertOpen(requestId);
      await saveItems(lines);
      if (status === "pending") await setStatus(requestId, "in_progress", ["pending"]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: purchasingKeys.all }),
  });
}

/**
 * Completes the purchase: saves the items, then sets the request to "purchased" (from "in_progress").
 * The database trigger adds the purchased quantities to the central stock, so the client never writes stock.
 * If the status change fails after the items were saved, the error is shown and nothing else is touched.
 */
export function useCompletePurchase(requestId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (lines: PurchaseLine[]) => {
      const status = await assertOpen(requestId);
      await saveItems(lines);
      if (status === "pending") await setStatus(requestId, "in_progress", ["pending"]);
      await setStatus(requestId, "purchased", ["in_progress"]);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: purchasingKeys.all });
      void qc.invalidateQueries({ queryKey: ["warehouse"] }); // stock lists owned by the warehouse feature
      // The database trigger updates stock a moment after the status change, so refetch the stock once more.
      window.setTimeout(() => {
        void qc.invalidateQueries({ queryKey: purchasingKeys.centralStockAll });
        void qc.invalidateQueries({ queryKey: ["warehouse"] });
      }, STOCK_REFETCH_DELAY_MS);
    },
  });
}

/** Cancels a request that is still open (pending / in progress). */
export function useCancelPurchase(requestId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await assertOpen(requestId);
      await setStatus(requestId, "cancelled", ["pending", "in_progress"]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: purchasingKeys.all }),
  });
}
