import i18n from "@/lib/i18n";

export const formatNumber = (value: number | string) => Number(value).toLocaleString(i18n.language);
export const formatDate = (value: string) => new Date(value).toLocaleDateString(i18n.language);
export const formatDateTime = (value: string) => new Date(value).toLocaleString(i18n.language);
