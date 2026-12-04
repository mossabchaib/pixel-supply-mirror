import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { w as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useViewer } from "./useViewer-4EHeFk9Z.mjs";
import { X as Clock, _t as ArrowUpLeft, lt as CheckCheck, mt as Bell, z as Inbox } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { n as useNotifications, t as useMarkRead } from "./useNotifications-Bw87ov_P.mjs";
import { t as Card } from "./card-Cgqt6B_E.mjs";
import { t as useLocale } from "./useLocale-CNggcC9s.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-RfGdbdvX.js
var import_jsx_runtime = require_jsx_runtime();
function details(params) {
	if (!params || typeof params !== "object") return "";
	const p = params;
	return [
		p.order,
		p.bl,
		p.product
	].filter((v) => typeof v === "string" && v.length > 0).join(" · ");
}
function NotificationsPage() {
	const { t } = useTranslation();
	const locale = useLocale();
	const router = useRouter();
	function text(value) {
		if (!value) return "";
		return value.startsWith("events.") ? t(value) : value;
	}
	const viewer = useViewer();
	const { data = [], isLoading } = useNotifications(viewer.userId);
	const markRead = useMarkRead(viewer.userId);
	const hasUnread = data.some((n) => !n.is_read);
	const unreadCount = data.filter((n) => !n.is_read).length;
	function openNotification(id, isRead, link) {
		if (!isRead) markRead.mutate(id);
		if (link && link !== "/notifications") router.history.push(link);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-5xl space-y-7 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("notifications.header.center") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-bold tracking-tight",
							children: t("notifications.header.title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: t("notifications.header.subtitle")
						})
					]
				}), hasUnread && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "gap-2 rounded-xl",
					onClick: () => markRead.mutate(void 0),
					disabled: markRead.isPending,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-4 w-4" }), t("notifications.header.markAllRead")]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-4 rounded-2xl border p-4 shadow-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("notifications.summary.total")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: data.length
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-4 rounded-2xl border p-4 shadow-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("notifications.summary.unread")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: unreadCount
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: t("notifications.list.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: t("notifications.list.count", { count: data.length })
					})]
				}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center justify-center gap-3 rounded-2xl p-12 shadow-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("notifications.list.loading")
					})]
				}) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex flex-col items-center justify-center rounded-2xl border-dashed py-16 text-center shadow-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-7 w-7 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: t("notifications.empty.title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: t("notifications.empty.description")
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: data.map((n) => {
						const extra = details(n.params);
						const clickable = Boolean(n.link) || !n.is_read;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: clickable ? "button" : void 0,
							tabIndex: clickable ? 0 : void 0,
							onClick: () => openNotification(n.id, n.is_read, n.link),
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									openNotification(n.id, n.is_read, n.link);
								}
							},
							className: "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: `group relative overflow-hidden rounded-2xl p-4 shadow-none transition-all hover:border-primary/30 hover:shadow-sm sm:p-5 ${n.is_read ? "bg-card" : "border-primary/30 bg-primary/[0.025]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 sm:gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.is_read ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "font-semibold text-sm sm:text-base",
															children: text(n.title)
														}),
														extra && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															dir: "ltr",
															className: "rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground",
															children: extra
														}),
														!n.is_read && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary" })
													]
												}),
												n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm leading-6 text-muted-foreground",
													children: text(n.body)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs text-muted-foreground",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(n.created_at).toLocaleString(locale) }),
														!n.is_read && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-primary font-medium",
															children: t("notifications.list.newBadge")
														})
													]
												})
											]
										}),
										n.link && n.link !== "/notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpLeft, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary ltr:-scale-x-100" })
									]
								})
							})
						}, n.id);
					})
				})]
			})
		]
	});
}
var SplitComponent = NotificationsPage;
//#endregion
export { SplitComponent as component };
