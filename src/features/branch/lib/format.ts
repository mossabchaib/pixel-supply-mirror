import i18n from "@/lib/i18n";

export const formatDate = (iso: string | null | undefined, locale: string = i18n.language) =>
  iso ? new Date(iso).toLocaleDateString(locale) : "—";

export const formatNumber = (value: number | null | undefined, locale: string = i18n.language) =>
  value === null || value === undefined
    ? "—"
    : value.toLocaleString(locale, { maximumFractionDigits: 3 });

export const formatMoney = (value: number | null | undefined, locale: string = i18n.language) =>
  value === null || value === undefined
    ? "—"
    : value.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
