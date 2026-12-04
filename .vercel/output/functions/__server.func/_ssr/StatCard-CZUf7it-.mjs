import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StatCard-CZUf7it-.js
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ title, value, detail, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "stat-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value }),
			detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail })
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "stat-icon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
		})]
	});
}
//#endregion
export { StatCard as t };
