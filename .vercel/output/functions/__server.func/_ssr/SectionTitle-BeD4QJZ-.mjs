import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SectionTitle-BeD4QJZ-.js
var import_jsx_runtime = require_jsx_runtime();
var WarehouseError = class extends Error {
	code;
	/** optional extra text (already Arabic) shown after the main message */
	detail;
	constructor(code, detail = "") {
		super(code);
		this.code = code;
		this.detail = detail;
	}
};
/**
* True when the database refused a stock reservation (check constraint reserved <= quantity,
* or a trigger exception that mentions stock). Used when moving an order to "preparing".
*/
function isStockConstraintError(error) {
	const e = error;
	if (!e) return false;
	if (e.code === "23514") return true;
	return e.code === "P0001" && /stock|reserv|insufficient|quantity/i.test(e.message ?? "");
}
/** Turns any thrown value (WarehouseError, Postgrest error, Error) into an Arabic message. */
function errorMessage(error, t) {
	if (error instanceof WarehouseError) {
		const detail = error.detail ? ` ${error.detail}` : "";
		switch (error.code) {
			case "INSUFFICIENT_STOCK": return t("warehouse.errors.insufficientStock") + detail;
			case "STALE": return t("warehouse.errors.stale");
			case "SHORTAGE": return t("warehouse.errors.shortage");
			case "NO_SHORTAGE": return t("warehouse.errors.noShortage");
			case "PURCHASE_PENDING": return t("warehouse.errors.purchasePending");
			case "DUPLICATE_BL": return t("warehouse.errors.duplicateBl");
			case "REASON_REQUIRED": return t("warehouse.errors.reasonRequired");
			case "STOCK_SAVE_FAILED": return t("warehouse.errors.stockSaveFailed");
		}
	}
	const code = error?.code;
	if (code === "23505") return t("warehouse.errors.duplicate");
	if (code === "42501") return t("warehouse.errors.forbidden");
	if (code === "23514") return t("warehouse.errors.check");
	return t("warehouse.errors.generic");
}
var formatNumber = (value) => Number(value).toLocaleString(i18n_default.language);
var formatDate = (value) => new Date(value).toLocaleDateString(i18n_default.language);
var formatDateTime = (value) => new Date(value).toLocaleString(i18n_default.language);
/** Same section heading as the rest of the app: title on one side, current role on the other. */
function SectionTitle({ title }) {
	const { t } = useTranslation();
	const viewer = useViewer();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "section-role",
			children: t(`roles.${viewer.role}`)
		})]
	});
}
//#endregion
export { formatDateTime as a, formatDate as i, WarehouseError as n, formatNumber as o, errorMessage as r, isStockConstraintError as s, SectionTitle as t };
