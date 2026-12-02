import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Every file src/locales/<code>.json (ar.json, fr.json, en.json...) is picked up automatically.
const files = import.meta.glob('/src/locales/*.json', { eager: true, import: 'default' }) as Record<string, Record<string, unknown>>;
const resources = Object.fromEntries(
  Object.entries(files).map(([path, data]) => [path.split('/').pop()!.replace('.json', ''), { translation: data }]),
);

const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
const stored = typeof window !== 'undefined' ? window.localStorage.getItem('lang') : null;
const initial = stored && stored in resources ? stored : 'ar';

export function applyDirection(lng: string) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lng;
  document.documentElement.dir = rtlLanguages.includes(lng) ? 'rtl' : 'ltr';
}

i18n.use(initReactI18next).init({
  resources,
  lng: initial,
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (lng) => {
  applyDirection(lng);
  try {
    window.localStorage.setItem('lang', lng);
  } catch {
    /* ignore */
  }
});
applyDirection(initial);

export default i18n;