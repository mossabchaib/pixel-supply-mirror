import { useTranslation } from 'react-i18next';

const locales: Record<string, string> = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-GB' };

/** Locale code for dates and numbers: new Date(x).toLocaleString(useLocale()) */
export function useLocale(): string {
  const { i18n } = useTranslation();
  return locales[i18n.language] ?? i18n.language;
}