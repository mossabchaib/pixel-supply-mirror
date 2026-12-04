import { b as getRouteApi } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useViewer-4EHeFk9Z.js
function useViewer() {
	return getRouteApi("/_authenticated").useRouteContext().viewer;
}
//#endregion
export { useViewer as t };
