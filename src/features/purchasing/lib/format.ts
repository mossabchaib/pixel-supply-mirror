import i18n from "@/lib/i18n";

// Outside React components the locale comes from i18n. Arabic keeps the same ar-DZ formats as before.
const locale = () => (i18n.language?.startsWith("fr") ? "fr-FR" : "ar-DZ");

export const formatDate = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString(locale()) : "—";

export const formatNumber = (value: number | null | undefined) =>
  value === null || value === undefined
    ? "—"
    : value.toLocaleString(locale(), { maximumFractionDigits: 3 });

export const formatMoney = (value: number | null | undefined) =>
  value === null || value === undefined
    ? "—"
    : value.toLocaleString(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
