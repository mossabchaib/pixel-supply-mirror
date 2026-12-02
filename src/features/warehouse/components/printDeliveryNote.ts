import type { TFunction } from "i18next";
import i18n from "@/lib/i18n";
import type { DeliveryNote } from "../api/useDeliveryNotes";
import { formatDateTime, formatNumber } from "./format";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Prints one delivery note (BL) from a hidden iframe, so the app layout (sidebar, header)
 * is never part of the printout. Only neutral inherited colors are used.
 */
export function printDeliveryNote(note: DeliveryNote, t: TFunction) {
  const rows = (note.orders?.order_items ?? [])
    .map(
      (item, index) =>
        `<tr><td>${index + 1}</td><td>${escapeHtml(item.products?.name ?? "—")}</td><td dir="ltr">${escapeHtml(item.products?.sku ?? "")}</td><td>${formatNumber(item.requested_qty)} ${escapeHtml(item.products?.unit ?? "")}</td></tr>`,
    )
    .join("");
  const label = (key: string) => escapeHtml(t(key));
  const html = `<!doctype html><html lang="${i18n.language}" dir="${i18n.dir()}"><head><meta charset="utf-8"><title>${escapeHtml(note.bl_number)}</title>
<style>
body{font-family:sans-serif;margin:24px}
h1{font-size:22px;margin:0 0 4px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin:16px 0;font-size:14px}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{border:1px solid currentColor;padding:6px 8px;text-align:start}
.sign{display:flex;justify-content:space-between;margin-top:56px;font-size:14px}
.sign div{width:30%;border-top:1px solid currentColor;padding-top:6px;text-align:center}
</style></head><body>
<h1>${label("warehouse.delivery.print.title")} <span dir="ltr">${escapeHtml(note.bl_number)}</span></h1>
<div class="meta">
<div>${label("warehouse.delivery.order")}: <span dir="ltr">${escapeHtml(note.orders?.order_number ?? "—")}</span></div>
<div>${label("warehouse.delivery.branch")}: ${escapeHtml(note.orders?.branches?.name ?? "—")}</div>
<div>${label("warehouse.delivery.createdAt")}: ${formatDateTime(note.created_at)}</div>
<div>${label("warehouse.delivery.status")}: ${escapeHtml(t(`status.${note.status}`))}</div>
<div>${label("warehouse.delivery.branchManager")}: ${escapeHtml(note.manager?.full_name || "—")}</div>
<div>${label("warehouse.delivery.driver")}: ${escapeHtml(note.driver?.full_name || "—")}</div>
</div>
<table><thead><tr><th>#</th><th>${label("warehouse.orders.product")}</th><th>SKU</th><th>${label("warehouse.delivery.qty")}</th></tr></thead><tbody>${rows}</tbody></table>
<div class="sign"><div>${label("warehouse.delivery.print.warehouse")}</div><div>${label("warehouse.delivery.print.driver")}</div><div>${label("warehouse.delivery.print.receiver")}</div></div>
</body></html>`;

  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.className = "invisible fixed size-0 border-0";
  frame.srcdoc = html;
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    setTimeout(() => frame.remove(), 60_000);
  };
  document.body.appendChild(frame);
}
