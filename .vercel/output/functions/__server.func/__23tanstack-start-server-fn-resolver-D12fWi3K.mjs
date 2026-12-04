//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-D12fWi3K.js
var manifest = {
	"1c4cdb0f595774763ae452848ac2e4703dd93aa3f51ec206523cabf0eca7c2a7": {
		functionName: "setUserActive_createServerFn_handler",
		importer: () => import("./_ssr/users.functions-BGXa1ueb.mjs")
	},
	"39be6dcdc2b003c6c3a1025c7441e83370e8c42bce7aa3bf00815ea320631230": {
		functionName: "updateUser_createServerFn_handler",
		importer: () => import("./_ssr/users.functions-BGXa1ueb.mjs")
	},
	"52e9a5cd45511f72db355015d0931881cdab168a1d2650a7403de4b1260a79e8": {
		functionName: "createUser_createServerFn_handler",
		importer: () => import("./_ssr/users.functions-BGXa1ueb.mjs")
	},
	"fec7c95ddf61a54ebf24c4fa99c4bff2b09e98a22d69c820d5d8cba5fe5e1348": {
		functionName: "listUsers_createServerFn_handler",
		importer: () => import("./_ssr/users.functions-BGXa1ueb.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
