import i18n from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import type {
  DriverDelivery,
  DriverDeliveryItem,
  DriverDeliveryStatus,
  DriverUpdateInput,
} from "./types";

/* ------------------------------------------------------------------ reading */

const DELIVERY_SELECT =
  "id, bl_number, status, created_at, delivered_at, receiver_name, driver_note, " +
  "order:orders(id, order_number, notes, branch:branches(name, address, phone), " +
  "items:order_items(id, requested_qty, product:products(name, sku, unit)))";

type One<T> = T | T[] | null;
type RawDelivery = {
  id: string;
  bl_number: string;
  status: DriverDeliveryStatus;
  created_at: string;
  delivered_at: string | null;
  receiver_name: string | null;
  driver_note: string | null;
  order: One<{
    id: string;
    order_number: string;
    notes: string | null;
    branch: One<{ name: string; address: string | null; phone: string | null }>;
    items: {
      id: string;
      requested_qty: number;
      product: One<{ name: string; sku: string; unit: string }>;
    }[];
  }>;
};

/** PostgREST returns an object for to-one embeds, but be defensive and accept a one-element array too. */
function first<T>(value: One<T> | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function normalise(row: RawDelivery): DriverDelivery {
  const order = first(row.order);
  const branch = first(order?.branch);
  const items: DriverDeliveryItem[] = (order?.items ?? []).map((item) => {
    const product = first(item.product);
    return {
      id: item.id,
      requestedQty: item.requested_qty,
      productName: product?.name ?? "",
      sku: product?.sku ?? "",
      unit: product?.unit ?? "",
    };
  });
  items.sort((a, b) => a.productName.localeCompare(b.productName));
  return {
    id: row.id,
    blNumber: row.bl_number,
    status: row.status,
    createdAt: row.created_at,
    deliveredAt: row.delivered_at,
    receiverName: row.receiver_name,
    driverNote: row.driver_note,
    orderId: order?.id ?? null,
    orderNumber: order?.order_number ?? "",
    orderNotes: order?.notes ?? null,
    branchName: branch?.name ?? "",
    branchAddress: branch?.address ?? null,
    branchPhone: branch?.phone ?? null,
    items,
  };
}

/** All deliveries of the logged-in driver (RLS also restricts this to his own rows). */
export async function fetchDriverDeliveries(driverId: string): Promise<DriverDelivery[]> {
  const { data, error } = await supabase
    .from("delivery_notes")
    .select(DELIVERY_SELECT)
    .eq("driver_id", driverId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  // Documented cast: receiver_name / driver_note are not in the generated types.ts, so the
  // typed query result cannot describe this select. RawDelivery above is the real row shape.
  return ((data ?? []) as unknown as RawDelivery[]).map(normalise);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** One delivery of this driver, or null when it does not exist or is not his. */
export async function fetchDriverDelivery(
  driverId: string,
  id: string,
): Promise<DriverDelivery | null> {
  if (!UUID_RE.test(id)) return null; // avoids a Postgres "invalid input syntax for uuid" error
  const { data, error } = await supabase
    .from("delivery_notes")
    .select(DELIVERY_SELECT)
    .eq("driver_id", driverId)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return normalise(data as unknown as RawDelivery); // same documented cast as above
}

/* ----------------------------------------------------------------- the rpc */

export type DriverErrorCode =
  | "not_a_driver"
  | "not_your_delivery"
  | "invalid_transition"
  | "note_required"
  | "receiver_required"
  | "unknown";

const KNOWN_CODES: DriverErrorCode[] = [
  "not_a_driver",
  "not_your_delivery",
  "invalid_transition",
  "note_required",
  "receiver_required",
];

export class DriverActionError extends Error {
  code: DriverErrorCode;
  constructor(code: DriverErrorCode, message: string) {
    super(message);
    this.name = "DriverActionError";
    this.code = code;
  }
}

/**
 * driver_update_delivery is not in the generated types.ts (that file is read only here), so
 * supabase.rpc() would reject the function name. This is the ONE documented cast: the client is
 * viewed through a minimal interface that only describes this single rpc. Calling the method on
 * the client keeps its `this` binding.
 */
type DriverRpcClient = {
  rpc(
    fn: "driver_update_delivery",
    args: { _id: string; _status: string; _receiver: string | null; _note: string | null },
  ): PromiseLike<{ error: { message: string } | null }>;
};

/** The only way a driver changes a delivery. Triggers handle order status, stock, dates and notifications. */
export async function driverUpdateDelivery(input: DriverUpdateInput): Promise<void> {
  const client = supabase as unknown as DriverRpcClient;
  const { error } = await client.rpc("driver_update_delivery", {
    _id: input.id,
    _status: input.status,
    _receiver: input.receiver?.trim() || null,
    _note: input.note?.trim() || null,
  });
  if (error) {
    const code = KNOWN_CODES.find((c) => error.message.includes(c)) ?? "unknown";
    throw new DriverActionError(code, error.message);
  }
}

/** Translated message for any error thrown by the helper above. */
export function getDriverErrorMessage(error: unknown): string {
  const code = error instanceof DriverActionError ? error.code : "unknown";
  switch (code) {
    case "not_a_driver":
      return i18n.t("driver.errors.notADriver");
    case "not_your_delivery":
      return i18n.t("driver.errors.notYourDelivery");
    case "invalid_transition":
      return i18n.t("driver.errors.invalidTransition");
    case "note_required":
      return i18n.t("driver.errors.noteRequired");
    case "receiver_required":
      return i18n.t("driver.errors.receiverRequired");
    default:
      return i18n.t("driver.errors.generic");
  }
}
