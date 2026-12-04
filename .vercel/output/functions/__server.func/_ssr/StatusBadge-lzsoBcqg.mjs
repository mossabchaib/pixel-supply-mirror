import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StatusBadge-lzsoBcqg.js
var import_jsx_runtime = require_jsx_runtime();
var statusTone = {
	draft: "neutral",
	sent: "info",
	under_review: "warning",
	approved: "success",
	awaiting_purchase: "warning",
	preparing: "info",
	ready_for_delivery: "success",
	assigned_to_driver: "info",
	in_delivery: "info",
	delivered: "success",
	rejected: "danger",
	cancelled: "neutral",
	pending: "warning",
	in_progress: "info",
	purchased: "success",
	assigned: "info",
	in_transit: "info",
	failed: "danger"
};
function StatusBadge({ status }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `status-badge status-${statusTone[status]}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), t(`status.${status}`)]
	});
}
//#endregion
export { statusTone as n, StatusBadge as t };
