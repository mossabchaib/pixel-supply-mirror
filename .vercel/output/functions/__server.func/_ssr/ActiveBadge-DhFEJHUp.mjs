import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as Badge } from "./badge-BJARe5zR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ActiveBadge-DhFEJHUp.js
var import_jsx_runtime = require_jsx_runtime();
function ActiveBadge({ active }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: active ? "default" : "secondary",
		children: active ? t("admin.common.active") : t("admin.common.inactive")
	});
}
//#endregion
export { ActiveBadge as t };
