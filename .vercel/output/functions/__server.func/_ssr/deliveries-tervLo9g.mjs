import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { $ as ClipboardCheck, O as PackageCheck, rt as CircleAlert, s as Truck, y as Printer } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogFooter, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-86svA3Hw.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as StatusBadge } from "./StatusBadge-lzsoBcqg.mjs";
import { t as i18n_default } from "./i18n-DpmDktk5.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-IlwsC7mc.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { t as useLocale } from "./useLocale-CNggcC9s.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/deliveries-tervLo9g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var branchKeys = {
	all: ["branch"],
	deliveries: ["branch", "delivery_notes"],
	drivers: ["branch", "drivers"]
};
/** Delivery notes visible to the viewer (RLS limits a branch manager to notes of their own branch). */
async function fetchDeliveries() {
	const { data, error } = await supabase.from("delivery_notes").select(`*,
       driver:profiles!delivery_notes_driver_id_fkey(full_name, phone),
       orders(id, order_number, notes, created_at, branches(name, address, phone),
         order_items(id, requested_qty, available_qty, products(name, sku, unit)))`).order("created_at", { ascending: false }).limit(500);
	if (error) throw error;
	return data;
}
function useDeliveriesOptions() {
	return {
		queryKey: branchKeys.deliveries,
		queryFn: fetchDeliveries
	};
}
function useDeliveries() {
	return useQuery(useDeliveriesOptions());
}
/** Active profiles whose role is "driver". user_roles has no FK to profiles, so this takes two queries. */
function useDrivers(enabled) {
	return useQuery({
		queryKey: branchKeys.drivers,
		enabled,
		queryFn: async () => {
			const roles = await supabase.from("user_roles").select("user_id").eq("role", "driver");
			if (roles.error) throw roles.error;
			const ids = roles.data.map((row) => row.user_id);
			if (!ids.length) return [];
			const profiles = await supabase.from("profiles").select("id, full_name, phone").in("id", ids).eq("is_active", true).order("full_name");
			if (profiles.error) throw profiles.error;
			return profiles.data;
		}
	});
}
var BranchError = class extends Error {
	code;
	constructor(code) {
		super(code);
		this.code = code;
		this.name = "BranchError";
	}
};
function branchErrorMessage(error, t) {
	if (error instanceof BranchError && error.code === "status_changed") return t("branch.errors.statusChanged");
	if (error instanceof BranchError) return t("branch.errors.denied");
	return t("branch.errors.generic");
}
/**
* Approves a delivery note and assigns the driver in one step (status -> "assigned").
* Only touches delivery_notes: a branch manager cannot update orders under the current RLS.
*/
function useApproveDelivery() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, driverId }) => {
			const { data, error } = await supabase.from("delivery_notes").update({
				driver_id: driverId,
				status: "assigned"
			}).eq("id", id).in("status", ["pending", "approved"]).select("id");
			if (error) throw error;
			if (!data?.length) {
				const { data: current } = await supabase.from("delivery_notes").select("status").eq("id", id).maybeSingle();
				const open = current && (current.status === "pending" || current.status === "approved");
				throw new BranchError(current && !open ? "status_changed" : "denied");
			}
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: branchKeys.all })
	});
}
var escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/**
* Page rules for the paper copy. `@page` cannot be expressed as a utility class, so it lives here, inside the
* print document itself, and affects nothing in the app.
*/
var PRINT_CSS = `
  @page { size: A4 portrait; margin: 15mm 15mm 18mm; }
  html, body { margin: 0; padding: 0; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
`;
/** The full HTML of the print document: the element, the app's own stylesheets (theme tokens, fonts) and PRINT_CSS. */
function buildPrintDocument(element, title) {
	const styles = Array.from(document.head.querySelectorAll("link[rel=\"stylesheet\"], style")).map((node) => node.outerHTML).join("");
	return `<!doctype html><html lang="${i18n_default.language}" dir="${i18n_default.dir()}"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>${styles}<style>${PRINT_CSS}</style></head><body class="bg-background text-foreground">${element.outerHTML}</body></html>`;
}
/**
* Prints one element on its own. The element is copied into a hidden A4-sized iframe together with the app's
* stylesheets and only that iframe is printed, so the sidebar and header of the app never reach the paper.
*/
function printElement(element, title) {
	const iframe = document.createElement("iframe");
	iframe.setAttribute("aria-hidden", "true");
	iframe.tabIndex = -1;
	iframe.className = "pointer-events-none fixed -start-[9999px] top-0 h-[297mm] w-[210mm] border-0";
	const cleanup = () => iframe.remove();
	iframe.onload = () => {
		const frameWindow = iframe.contentWindow;
		if (!frameWindow) return cleanup();
		frameWindow.onafterprint = cleanup;
		(frameWindow.document.fonts?.ready ?? Promise.resolve()).then(() => {
			frameWindow.focus();
			frameWindow.print();
		});
		window.setTimeout(cleanup, 6e4);
	};
	iframe.srcdoc = buildPrintDocument(element, title);
	document.body.appendChild(iframe);
}
var formatDate = (iso, locale = i18n_default.language) => iso ? new Date(iso).toLocaleDateString(locale) : "—";
var formatNumber = (value, locale = i18n_default.language) => value === null || value === void 0 ? "—" : value.toLocaleString(locale, { maximumFractionDigits: 3 });
/**
* The delivery note (BL) as a document. Used for the on-screen review and, copied into the print frame, as the
* A4 paper copy. Codes (BL number, order number, SKU) are isolated as LTR runs so they read correctly inside RTL text.
*/
var BlDocument = (0, import_react.forwardRef)(function BlDocument({ note }, ref) {
	const { t, i18n } = useTranslation();
	const locale = useLocale();
	const order = note.orders;
	const items = order?.order_items ?? [];
	const driverName = note.driver?.full_name || "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		dir: i18n.dir(),
		lang: i18n.language,
		className: "space-y-6 bg-background p-6 text-foreground print:space-y-5 print:p-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-4 border-b pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold",
					children: t("branch.bl.title")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: t("branch.bl.appName")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, {
						className: "text-lg font-bold",
						children: note.bl_number
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid grid-cols-2 gap-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t("branch.bl.order"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: order?.order_number ?? "—" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t("branch.bl.date"),
						children: formatDate(note.created_at, locale)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
						label: t("branch.bl.branch"),
						children: [order?.branches?.name ?? "—", order?.branches?.address && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-muted-foreground",
							children: order.branches.address
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t("branch.bl.driver"),
						children: driverName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "print:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: t("branch.bl.status"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: note.status })
						})
					}),
					order?.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: t("branch.bl.notes"),
							children: order.notes
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full table-fixed border-collapse text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "table-header-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b bg-muted print:[print-color-adjust:exact]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-[44%] p-2 text-start",
								children: t("branch.bl.product")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-[22%] p-2 text-start",
								children: t("branch.bl.sku")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-[16%] p-2 text-start",
								children: t("branch.bl.unit")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-[18%] p-2 text-start",
								children: t("branch.bl.quantity")
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "break-inside-avoid border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "break-words p-2 font-medium",
							children: item.products?.name ?? "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "break-words p-2 text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: item.products?.sku ?? "—" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "break-words p-2",
							children: item.products?.unit ?? "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "p-2 font-medium",
							children: formatNumber(item.requested_qty, locale)
						})
					]
				}, item.id)), items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 4,
					className: "p-4 text-center text-muted-foreground",
					children: t("branch.bl.noItems")
				}) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-10 break-inside-avoid pt-10 text-center text-sm",
				children: [t("branch.bl.signDriver"), t("branch.bl.signReceiver")].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-medium",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t" })]
				}, label))
			})
		]
	});
});
function Code({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
		dir: "ltr",
		className: `inline-block ${className ?? ""}`.trim(),
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "break-words",
			children
		})]
	});
}
function BlPreviewDialog({ note, onClose }) {
	const { t } = useTranslation();
	const ref = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: note !== null,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir: "rtl",
			className: "max-h-[90vh] max-w-3xl overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("branch.bl.preview") }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: note?.bl_number }),
				note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlDocument, {
						ref,
						note
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onClose,
						children: t("common.close")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "gap-2",
						onClick: () => ref.current && note && printElement(ref.current, note.bl_number),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), t("branch.bl.print")]
					})]
				})
			]
		})
	});
}
function ReviewDeliveryDialog({ note, onClose }) {
	const { t } = useTranslation();
	const [driverId, setDriverId] = (0, import_react.useState)("");
	const drivers = useDrivers(note !== null);
	const approve = useApproveDelivery();
	const close = () => {
		if (approve.isPending) return;
		setDriverId("");
		onClose();
	};
	const submit = () => {
		if (!note || !driverId) return;
		approve.mutate({
			id: note.id,
			driverId
		}, {
			onSuccess: () => {
				toast.success(t("branch.approved"));
				setDriverId("");
				onClose();
			},
			onError: (error) => toast.error(branchErrorMessage(error, t))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: note !== null,
		onOpenChange: (open) => !open && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir: "rtl",
			className: "max-h-[90vh] max-w-3xl overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("branch.review.title") }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("branch.review.body") }),
				note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlDocument, { note })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "driver",
							children: t("branch.review.driver")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: driverId,
							onValueChange: setDriverId,
							disabled: drivers.isLoading || !drivers.data?.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "driver",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: drivers.isLoading ? t("common.loading") : t("branch.review.chooseDriver") })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: drivers.data?.map((driver) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: driver.id,
								children: driver.full_name || driver.phone || driver.id.slice(0, 8)
							}, driver.id)) })]
						}),
						drivers.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-destructive",
							children: [
								t("branch.review.driversError"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "underline",
									onClick: () => void drivers.refetch(),
									children: t("common.retry")
								})
							]
						}),
						drivers.isSuccess && drivers.data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: t("branch.review.noDrivers")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						disabled: approve.isPending,
						onClick: close,
						children: t("common.cancel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: !driverId || approve.isPending,
						onClick: submit,
						children: approve.isPending ? t("common.saving") : t("branch.review.approve")
					})]
				})
			]
		})
	});
}
var statusFilters = [
	"pending",
	"approved",
	"assigned",
	"in_transit",
	"delivered",
	"failed"
];
function DeliveriesPage() {
	const { t } = useTranslation();
	const locale = useLocale();
	const { data, isLoading, isError, refetch } = useDeliveries();
	const [reviewing, setReviewing] = (0, import_react.useState)(null);
	const [viewing, setViewing] = (0, import_react.useState)(null);
	const title = t("nav.branchDeliveries");
	const subtitle = t("branch.subtitle");
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (isError || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: CircleAlert,
			title: t("common.error"),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => void refetch(),
				children: t("common.retry")
			})
		})
	})] });
	const isOpen = (row) => row.status === "pending" || row.status === "approved";
	const driverName = (row) => row.driver?.full_name || "—";
	const count = (statuses) => data.filter((row) => statuses.includes(row.status)).length;
	const columns = [
		{
			key: "bl",
			title: t("branch.columns.bl"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: row.bl_number
			})
		},
		{
			key: "order",
			title: t("branch.columns.order"),
			render: (row) => row.orders?.order_number ?? "—"
		},
		{
			key: "branch",
			title: t("branch.columns.branch"),
			render: (row) => row.orders?.branches?.name ?? "—"
		},
		{
			key: "status",
			title: t("branch.columns.status"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: row.status })
		},
		{
			key: "driver",
			title: t("branch.columns.driver"),
			render: (row) => driverName(row)
		},
		{
			key: "date",
			title: t("branch.columns.date"),
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: formatDate(row.created_at, locale)
			})
		},
		{
			key: "actions",
			title: "",
			render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [isOpen(row) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					onClick: () => setReviewing(row),
					children: t("branch.review.open")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => setViewing(row),
					children: t("branch.bl.view")
				})]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title,
			subtitle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("branch.listTitle") })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: ClipboardCheck,
							title: t("branch.stats.review"),
							value: count(["pending", "approved"])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: Truck,
							title: t("branch.stats.onTheWay"),
							value: count(["assigned", "in_transit"])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: PackageCheck,
							title: t("branch.stats.delivered"),
							value: count(["delivered"])
						})
					]
				}), data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: t("branch.empty"),
					description: t("branch.emptyBody")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: data,
					rowKey: (row) => row.id,
					columns,
					searchText: (row) => `${row.bl_number} ${row.orders?.order_number ?? ""} ${row.orders?.branches?.name ?? ""} ${driverName(row)}`,
					filters: statusFilters.map((value) => ({
						value,
						label: t(`status.${value}`)
					})),
					filterValue: (row) => row.status
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDeliveryDialog, {
			note: reviewing,
			onClose: () => setReviewing(null)
		}, reviewing?.id ?? "none"),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlPreviewDialog, {
			note: viewing,
			onClose: () => setViewing(null)
		})
	] });
}
var SplitComponent = DeliveriesPage;
//#endregion
export { SplitComponent as component };
