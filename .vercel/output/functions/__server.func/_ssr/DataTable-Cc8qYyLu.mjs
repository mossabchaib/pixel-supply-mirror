import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { t as Input } from "./input-CZ3u9afb.mjs";
import { at as ChevronRight, m as Search, ot as ChevronLeft, u as SlidersHorizontal } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DataTable-Cc8qYyLu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DataTable({ rows, columns, rowKey, searchText, filters = [], filterValue, pageSize = 10 }) {
	const { t } = useTranslation();
	const [search, setSearch] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const visible = (0, import_react.useMemo)(() => rows.filter((r) => searchText(r).toLowerCase().includes(search.toLowerCase()) && (!filter || filterValue?.(r) === filter)), [
		rows,
		search,
		filter,
		filterValue,
		searchText
	]);
	const total = Math.max(1, Math.ceil(visible.length / Math.max(1, pageSize)));
	const current = Math.min(page, total);
	const slice = visible.slice((current - 1) * pageSize, current * pageSize);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "data-table",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-toolbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "table-search",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"aria-label": t("common.search"),
						placeholder: t("common.search"),
						value: search,
						onChange: (e) => {
							setSearch(e.target.value);
							setPage(1);
						}
					})]
				}), filters.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "table-filter",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": t("common.filter"),
						value: filter,
						onChange: (e) => {
							setFilter(e.target.value);
							setPage(1);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: t("common.all")
						}), filters.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: f.value,
							children: f.label
						}, f.value))]
					})]
				})]
			}),
			slice.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t("common.noResults") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-scroll",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: c.title }, c.key)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: slice.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.render(row) }, c.key)) }, rowKey(row))) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-pagination",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("common.page", {
					page: current,
					total
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					title: t("common.previous"),
					disabled: current <= 1,
					onClick: () => setPage(current - 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					title: t("common.next"),
					disabled: current >= total,
					onClick: () => setPage(current + 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
				})] })]
			})
		]
	});
}
//#endregion
export { DataTable as t };
