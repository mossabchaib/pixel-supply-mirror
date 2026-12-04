import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { c as TriangleAlert, v as RefreshCw } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/format-DD21hmOe.js
var import_jsx_runtime = require_jsx_runtime();
/** Error state with a retry button. Use with `onRetry={() => query.refetch()}`. */
function QueryErrorState({ onRetry }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: TriangleAlert,
		title: t("orders.errorState.title"),
		description: t("orders.errorState.body"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			onClick: onRetry,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), t("orders.errorState.retry")]
		})
	});
}
var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var currentLocale = () => i18n_default.language.startsWith("fr") ? "fr-FR" : "ar-DZ";
function isUuid(value) {
	return !!value && UUID_RE.test(value);
}
function formatDate(value) {
	if (!value) return "—";
	return new Date(value).toLocaleDateString(currentLocale());
}
function formatDateTime(value) {
	if (!value) return "—";
	return new Date(value).toLocaleString(currentLocale());
}
function formatQty(value) {
	if (value === null || value === void 0) return "—";
	return new Intl.NumberFormat(currentLocale(), { maximumFractionDigits: 3 }).format(value);
}
//#endregion
export { isUuid as a, formatQty as i, formatDate as n, formatDateTime as r, QueryErrorState as t };
