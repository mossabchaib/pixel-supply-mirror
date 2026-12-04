import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Skeleton } from "./skeleton-DFoor5SV.mjs";
import { D as PackageOpen, ot as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LoadingSkeleton-BBMTdiUQ.js
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ title, subtitle, actions }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "page-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "breadcrumb",
			children: [
				t("pages.breadcrumb"),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 13 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-heading-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: subtitle })] }), actions]
		})]
	});
}
function EmptyState({ title, description, icon: Icon = PackageOpen, action }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty-state",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "empty-illustration",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "empty-line empty-line-one" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "empty-line empty-line-two" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "empty-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { strokeWidth: 1.3 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "empty-dot" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title ?? t("pages.empty") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description ?? t("pages.emptyBody") }),
			action
		]
	});
}
function LoadingSkeleton() {
	const { t } = useTranslation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5 p-8",
		role: "status",
		"aria-label": t("common.loading"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-48" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-72 max-w-full" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" })
		]
	});
}
//#endregion
export { LoadingSkeleton as n, PageHeader as r, EmptyState as t };
