import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { ct as Check } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OrderTimeline-Bjz6p-1E.js
var import_jsx_runtime = require_jsx_runtime();
function OrderTimeline({ events }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "order-timeline",
		children: events.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			"data-completed": event.completed,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "timeline-point",
				children: event.completed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 13 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t(`status.${event.status}`) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: event.date })] })]
		}, index))
	});
}
//#endregion
export { OrderTimeline as t };
