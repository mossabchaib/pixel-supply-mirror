import { useTranslation } from "react-i18next";

/**
 * Current UI locale for toLocaleDateString / toLocaleString / Intl.NumberFormat.
 * NOTE: '@/lib/useLocale' does not exist in the uploaded project, and src/lib is off limits,
 * so this small local hook stands in for it (same name, same return value: a locale string).
 * When '@/lib/useLocale' exists, replace this file's body with:
 *   export { useLocale } from '@/lib/useLocale';
 */
export function useLocale(): string {
  const { i18n } = useTranslation();
  return i18n.resolvedLanguage ?? i18n.language ?? "ar";
}
