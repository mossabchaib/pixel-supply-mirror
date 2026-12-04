import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { t as canAccess } from "./access-D6WeMyeQ.mjs";
import { t as routeDefinitions } from "./routes-cQ7B8FGh.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Gt as redirect, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, w as useRouter, x as Link, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import "./i18n-DpmDktk5.mjs";
import { t as viewerOptions } from "./viewer-jmYaze_W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-7RDGkqsG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-S9UqmfSL.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "الصفحة غير موجودة"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "العودة إلى الرئيسية"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "تعذّر تحميل الصفحة"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "حدث خطأ ما. يمكنك إعادة المحاولة أو العودة إلى الرئيسية."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "إعادة المحاولة"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "الرئيسية"
					})]
				})
			]
		})
	});
}
var Route$17 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "منصة سلسلة التوريد الذكية" },
			{
				name: "description",
				content: "منصة رقمية لإدارة الطلب والشراء والتخزين والتوزيع"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ar",
		dir: "rtl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$17.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var Route$16 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({ to: "/dashboard" });
} });
var $$splitComponentImporter$15 = () => import("../_authenticated-BN7RTQEj.mjs");
var Route$15 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async ({ context }) => {
		const { data: { session } } = await supabase.auth.getSession();
		if (!session) throw redirect({ to: "/login" });
		try {
			return { viewer: await context.queryClient.ensureQueryData(viewerOptions(session.user.id, session.user.email ?? "")) };
		} catch {
			await supabase.auth.signOut();
			throw redirect({ to: "/login" });
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./login-DV9rul28.mjs");
var Route$14 = createFileRoute("/login")({
	ssr: false,
	beforeLoad: async () => {
		const { data: { session } } = await supabase.auth.getSession();
		if (session) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
/** Use in a route: beforeLoad: guard('users'). Redirects to /dashboard if the role is not allowed. */
var guard = (page) => ({ context }) => {
	if (!canAccess(context.viewer.role, routeDefinitions[page].roles)) throw redirect({ to: "/dashboard" });
};
var $$splitComponentImporter$13 = () => import("./dashboard-0S45nDHk.mjs");
var Route$13 = createFileRoute("/_authenticated/dashboard")({
	beforeLoad: guard("dashboard"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./notifications-RfGdbdvX.mjs");
var Route$12 = createFileRoute("/_authenticated/notifications")({
	beforeLoad: guard("notifications"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./branches-BOTaf_eO.mjs");
var Route$11 = createFileRoute("/_authenticated/admin/branches")({
	beforeLoad: guard("branches"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./reports-vSQsBTvz.mjs");
var Route$10 = createFileRoute("/_authenticated/admin/reports")({
	beforeLoad: guard("reports"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./users-_WQprP8V.mjs");
var Route$9 = createFileRoute("/_authenticated/admin/users")({
	beforeLoad: guard("users"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./deliveries-tervLo9g.mjs");
var Route$8 = createFileRoute("/_authenticated/branch/deliveries")({
	beforeLoad: guard("branchDeliveries"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("../_id-DnemghIR.mjs");
var Route$7 = createFileRoute("/_authenticated/orders/$id")({
	beforeLoad: guard("orderDetails"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./delivery-notes-CQjIhbwC.mjs");
var Route$6 = createFileRoute("/_authenticated/warehouse/delivery-notes")({
	beforeLoad: guard("deliveryNotes"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./incoming-orders-CLCb9815.mjs");
var Route$5 = createFileRoute("/_authenticated/warehouse/incoming-orders")({
	beforeLoad: guard("incomingOrders"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./inventory-CoWDefBX.mjs");
var Route$4 = createFileRoute("/_authenticated/warehouse/inventory")({
	beforeLoad: guard("inventory"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./orders-BKI4YLIC.mjs");
var Route$3 = createFileRoute("/_authenticated/office/orders/")({
	beforeLoad: guard("officeOrders"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./new-CM_ewTNt.mjs");
var Route$2 = createFileRoute("/_authenticated/office/orders/new")({
	beforeLoad: guard("newOrder"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./requests-D178OHe1.mjs");
var Route$1 = createFileRoute("/_authenticated/purchasing/requests/")({
	beforeLoad: guard("purchaseRequests"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_id-VW9l3R0I.mjs");
var Route = createFileRoute("/_authenticated/purchasing/requests/$id")({
	beforeLoad: guard("purchaseDetails"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$16.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$17
});
var AuthenticatedRoute = Route$15.update({
	id: "/_authenticated",
	getParentRoute: () => Route$17
});
var LoginRoute = Route$14.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$17
});
var AuthenticatedDashboardRoute = Route$13.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedNotificationsRoute = Route$12.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedAdminBranchesRoute = Route$11.update({
	id: "/admin/branches",
	path: "/admin/branches",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedAdminReportsRoute = Route$10.update({
	id: "/admin/reports",
	path: "/admin/reports",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedAdminUsersRoute = Route$9.update({
	id: "/admin/users",
	path: "/admin/users",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedBranchDeliveriesRoute = Route$8.update({
	id: "/branch/deliveries",
	path: "/branch/deliveries",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedOrdersIdRoute = Route$7.update({
	id: "/orders/$id",
	path: "/orders/$id",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedWarehouseDeliveryNotesRoute = Route$6.update({
	id: "/warehouse/delivery-notes",
	path: "/warehouse/delivery-notes",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedWarehouseIncomingOrdersRoute = Route$5.update({
	id: "/warehouse/incoming-orders",
	path: "/warehouse/incoming-orders",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedWarehouseInventoryRoute = Route$4.update({
	id: "/warehouse/inventory",
	path: "/warehouse/inventory",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedOfficeOrdersIndexRoute = Route$3.update({
	id: "/office/orders/",
	path: "/office/orders/",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedOfficeOrdersNewRoute = Route$2.update({
	id: "/office/orders/new",
	path: "/office/orders/new",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPurchasingRequestsIndexRoute = Route$1.update({
	id: "/purchasing/requests/",
	path: "/purchasing/requests/",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedRouteChildren = {
	AuthenticatedDashboardRoute,
	AuthenticatedNotificationsRoute,
	AuthenticatedAdminBranchesRoute,
	AuthenticatedAdminReportsRoute,
	AuthenticatedAdminUsersRoute,
	AuthenticatedBranchDeliveriesRoute,
	AuthenticatedOrdersIdRoute,
	AuthenticatedWarehouseDeliveryNotesRoute,
	AuthenticatedWarehouseIncomingOrdersRoute,
	AuthenticatedWarehouseInventoryRoute,
	AuthenticatedOfficeOrdersNewRoute,
	AuthenticatedPurchasingRequestsIdRoute: Route.update({
		id: "/purchasing/requests/$id",
		path: "/purchasing/requests/$id",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedOfficeOrdersIndexRoute,
	AuthenticatedPurchasingRequestsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren),
	LoginRoute
};
var routeTree = Route$17._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
