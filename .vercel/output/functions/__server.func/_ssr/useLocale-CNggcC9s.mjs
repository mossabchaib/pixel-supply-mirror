import { t as useTranslation } from "../_libs/react-i18next.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useLocale-CNggcC9s.js
var locales = {
	ar: "ar-DZ",
	fr: "fr-FR",
	en: "en-GB"
};
/** Locale code for dates and numbers: new Date(x).toLocaleString(useLocale()) */
function useLocale() {
	const { i18n } = useTranslation();
	return locales[i18n.language] ?? i18n.language;
}
//#endregion
export { useLocale as t };
