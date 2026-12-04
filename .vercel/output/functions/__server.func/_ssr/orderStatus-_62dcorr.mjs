//#region node_modules/.nitro/vite/services/ssr/assets/orderStatus-_62dcorr.js
/** The fixed happy-path flow of an order (used by the timeline). */
var orderFlow = [
	"draft",
	"sent",
	"under_review",
	"approved",
	"preparing",
	"ready_for_delivery",
	"assigned_to_driver",
	"in_delivery",
	"delivered"
];
/** States that sit outside the happy-path flow. */
var offFlowStatuses = [
	"rejected",
	"cancelled",
	"awaiting_purchase"
];
function isOffFlow(status) {
	return offFlowStatuses.includes(status);
}
/** Orders that are neither draft nor finished (delivered / rejected / cancelled). */
var inProgressStatuses = [
	"sent",
	"under_review",
	"approved",
	"awaiting_purchase",
	"preparing",
	"ready_for_delivery",
	"assigned_to_driver",
	"in_delivery"
];
var allOrderStatuses = [
	"draft",
	"sent",
	"under_review",
	"approved",
	"awaiting_purchase",
	"preparing",
	"ready_for_delivery",
	"assigned_to_driver",
	"in_delivery",
	"delivered",
	"rejected",
	"cancelled"
];
//#endregion
export { orderFlow as i, inProgressStatuses as n, isOffFlow as r, allOrderStatuses as t };
