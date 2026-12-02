import type { TFunction } from "i18next";

/** Domain errors thrown by the warehouse api layer (translated in the UI). */
export type WarehouseErrorCode =
  | "STALE"
  | "SHORTAGE"
  | "NO_SHORTAGE"
  | "PURCHASE_PENDING"
  | "DUPLICATE_BL"
  | "REASON_REQUIRED"
  | "STOCK_SAVE_FAILED"
  | "INSUFFICIENT_STOCK";

export class WarehouseError extends Error {
  code: WarehouseErrorCode;
  /** optional extra text (already Arabic) shown after the main message */
  detail: string;
  constructor(code: WarehouseErrorCode, detail = "") {
    super(code);
    this.code = code;
    this.detail = detail;
  }
}

/**
 * True when the database refused a stock reservation (check constraint reserved <= quantity,
 * or a trigger exception that mentions stock). Used when moving an order to "preparing".
 */
export function isStockConstraintError(error: unknown): boolean {
  const e = error as { code?: string; message?: string } | null;
  if (!e) return false;
  if (e.code === "23514") return true;
  return e.code === "P0001" && /stock|reserv|insufficient|quantity/i.test(e.message ?? "");
}

/** Turns any thrown value (WarehouseError, Postgrest error, Error) into an Arabic message. */
export function errorMessage(error: unknown, t: TFunction): string {
  if (error instanceof WarehouseError) {
    const detail = error.detail ? ` ${error.detail}` : "";
    switch (error.code) {
      case "INSUFFICIENT_STOCK":
        return t("warehouse.errors.insufficientStock") + detail;
      case "STALE":
        return t("warehouse.errors.stale");
      case "SHORTAGE":
        return t("warehouse.errors.shortage");
      case "NO_SHORTAGE":
        return t("warehouse.errors.noShortage");
      case "PURCHASE_PENDING":
        return t("warehouse.errors.purchasePending");
      case "DUPLICATE_BL":
        return t("warehouse.errors.duplicateBl");
      case "REASON_REQUIRED":
        return t("warehouse.errors.reasonRequired");
      case "STOCK_SAVE_FAILED":
        return t("warehouse.errors.stockSaveFailed");
    }
  }
  const code = (error as { code?: string } | null)?.code;
  if (code === "23505") return t("warehouse.errors.duplicate");
  if (code === "42501") return t("warehouse.errors.forbidden");
  if (code === "23514") return t("warehouse.errors.check");
  return t("warehouse.errors.generic");
}
