//#region node_modules/.nitro/vite/services/ssr/assets/access-D6WeMyeQ.js
var webRoles = [
	"admin",
	"office_employee",
	"warehouse_manager",
	"purchasing_officer",
	"branch_manager"
];
function isWebRole(role) {
	return webRoles.some((r) => r === role);
}
function canAccess(role, allowed) {
	return isWebRole(role) && allowed.includes(role);
}
var teams = {
	admin: ["admin"],
	office: ["admin", "office_employee"],
	warehouse: ["admin", "warehouse_manager"],
	purchasing: ["admin", "purchasing_officer"],
	branch: ["admin", "branch_manager"]
};
//#endregion
export { webRoles as i, isWebRole as n, teams as r, canAccess as t };
