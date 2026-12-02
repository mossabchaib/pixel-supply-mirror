import { forwardRef } from "react";
import { useTranslation } from "react-i18next";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useLocale } from "@/lib/useLocale";
import type { DeliveryRow } from "../api/useDeliveries";
import { formatDate, formatNumber } from "../lib/format";

/**
 * The delivery note (BL) as a document. Used for the on-screen review and, copied into the print frame, as the
 * A4 paper copy. Codes (BL number, order number, SKU) are isolated as LTR runs so they read correctly inside RTL text.
 */
export const BlDocument = forwardRef<HTMLDivElement, { note: DeliveryRow }>(function BlDocument(
  { note },
  ref,
) {
  const { t, i18n } = useTranslation();
  const locale = useLocale();
  const order = note.orders;
  const items = order?.order_items ?? [];
  const driverName = note.driver?.full_name || "—";

  return (
    <div
      ref={ref}
      dir={i18n.dir()}
      lang={i18n.language}
      className="space-y-6 bg-background p-6 text-foreground print:space-y-5 print:p-0"
    >
      <header className="flex items-start justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-xl font-bold">{t("branch.bl.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("branch.bl.appName")}</p>
        </div>
        <div className="text-end">
          <Code className="text-lg font-bold">{note.bl_number}</Code>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-4 text-sm">
        <Field label={t("branch.bl.order")}>
          <Code>{order?.order_number ?? "—"}</Code>
        </Field>
        <Field label={t("branch.bl.date")}>{formatDate(note.created_at, locale)}</Field>
        <Field label={t("branch.bl.branch")}>
          {order?.branches?.name ?? "—"}
          {order?.branches?.address && (
            <span className="block text-xs text-muted-foreground">{order.branches.address}</span>
          )}
        </Field>
        <Field label={t("branch.bl.driver")}>{driverName}</Field>
        {/* The workflow status is useful on screen but meaningless on a paper copy. */}
        <div className="print:hidden">
          <Field label={t("branch.bl.status")}>
            <StatusBadge status={note.status} />
          </Field>
        </div>
        {order?.notes && (
          <div className="col-span-2">
            <Field label={t("branch.bl.notes")}>{order.notes}</Field>
          </div>
        )}
      </dl>

      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="table-header-group">
          <tr className="border-b bg-muted print:[print-color-adjust:exact]">
            <th className="w-[44%] p-2 text-start">{t("branch.bl.product")}</th>
            <th className="w-[22%] p-2 text-start">{t("branch.bl.sku")}</th>
            <th className="w-[16%] p-2 text-start">{t("branch.bl.unit")}</th>
            <th className="w-[18%] p-2 text-start">{t("branch.bl.quantity")}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            // break-inside-avoid keeps a row from being split across two pages
            <tr key={item.id} className="break-inside-avoid border-b">
              <td className="break-words p-2 font-medium">{item.products?.name ?? "—"}</td>
              <td className="break-words p-2 text-muted-foreground">
                <Code>{item.products?.sku ?? "—"}</Code>
              </td>
              <td className="break-words p-2">{item.products?.unit ?? "—"}</td>
              <td className="p-2 font-medium">{formatNumber(item.requested_qty, locale)}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={4} className="p-4 text-center text-muted-foreground">
                {t("branch.bl.noItems")}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Signatures stay together and are never pushed alone onto a page by a split row. */}
      <div className="grid grid-cols-2 gap-10 break-inside-avoid pt-10 text-center text-sm">
        {[t("branch.bl.signDriver"), t("branch.bl.signReceiver")].map((label) => (
          <div key={label} className="space-y-14">
            <div className="font-medium">{label}</div>
            <div className="border-t" />
          </div>
        ))}
      </div>
    </div>
  );
});

function Code({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={`inline-block ${className ?? ""}`.trim()}>
      {children}
    </bdi>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}
