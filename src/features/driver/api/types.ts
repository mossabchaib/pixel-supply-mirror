import type { Database } from "@/integrations/supabase/types";

/** Delivery status enum from the generated types (pending | approved | assigned | in_transit | delivered | failed). */
export type DriverDeliveryStatus = Database["public"]["Enums"]["delivery_status"];

/**
 * Local, flattened shape of a delivery note as the driver sees it.
 * receiver_name and driver_note are missing from the generated types.ts (read only, never edited),
 * so the rows are normalised here and the rest of the feature stays fully typed.
 */
export type DriverDeliveryItem = {
  id: string;
  requestedQty: number;
  productName: string;
  sku: string;
  unit: string;
};

export type DriverDelivery = {
  id: string;
  blNumber: string;
  status: DriverDeliveryStatus;
  createdAt: string;
  deliveredAt: string | null;
  receiverName: string | null;
  driverNote: string | null;
  orderId: string | null;
  orderNumber: string;
  orderNotes: string | null;
  branchName: string;
  branchAddress: string | null;
  branchPhone: string | null;
  items: DriverDeliveryItem[];
};

/** Statuses a driver may move a delivery to through the rpc. */
export type DriverTargetStatus = "in_transit" | "delivered" | "failed";

export type DriverUpdateInput = {
  id: string;
  status: DriverTargetStatus;
  /** Required when status is 'delivered'. */
  receiver?: string | null;
  /** Required when status is 'failed' (the reason); optional note for 'delivered'. */
  note?: string | null;
};

/** Tab filters of the list page and the statuses each one groups. */
export const tabStatuses = {
  toStart: ["assigned", "approved"],
  onTheWay: ["in_transit"],
  completed: ["delivered"],
  failed: ["failed"],
} as const satisfies Record<string, readonly DriverDeliveryStatus[]>;

export type DriverTab = keyof typeof tabStatuses;

export const canStart = (s: DriverDeliveryStatus) => s === "assigned" || s === "approved";
export const canConfirm = (s: DriverDeliveryStatus) => s === "in_transit";
export const canFail = (s: DriverDeliveryStatus) => canStart(s) || canConfirm(s);
