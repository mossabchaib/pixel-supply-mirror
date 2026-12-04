import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CYrU9eYM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { t as Input } from "./input-CZ3u9afb.mjs";
import { S as Pencil, T as PackageX, c as TriangleAlert, w as Package, x as Plus } from "../_libs/lucide-react.mjs";
import { t as useTranslation } from "../_libs/react-i18next.mjs";
import { t as FormModal } from "./FormModal-CJ4n7KYM.mjs";
import { t as Label } from "./label-69o3PQim.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as LoadingSkeleton, r as PageHeader, t as EmptyState } from "./LoadingSkeleton-BBMTdiUQ.mjs";
import { t as DataTable } from "./DataTable-Cc8qYyLu.mjs";
import { t as Badge } from "./badge-BJARe5zR.mjs";
import { t as Switch } from "./switch-5D3EZswy.mjs";
import { t as StatCard } from "./StatCard-CZUf7it-.mjs";
import { n as WarehouseError, o as formatNumber, r as errorMessage, t as SectionTitle } from "./SectionTitle-BeD4QJZ-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inventory-CoWDefBX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Products with their central-warehouse stock (stock.branch_id IS NULL). */
function useInventory() {
	return useQuery({
		queryKey: ["warehouse", "inventory"],
		queryFn: async () => {
			const { data, error } = await supabase.from("products").select("*, stock(*)").order("name");
			if (error) throw error;
			return data.map(({ stock, ...product }) => {
				const central = stock.find((s) => s.branch_id === null);
				const quantity = Number(central?.quantity ?? 0);
				const reserved = Number(central?.reserved_quantity ?? 0);
				const available = quantity - reserved;
				return {
					product,
					stockId: central?.id ?? null,
					quantity,
					reserved,
					available,
					isLow: available < Number(product.min_stock_level)
				};
			});
		}
	});
}
function useSaveProduct() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			const fields = {
				name: input.name,
				sku: input.sku,
				unit: input.unit,
				min_stock_level: input.min_stock_level,
				is_active: input.is_active
			};
			let productId = input.id;
			if (productId) {
				const { error } = await supabase.from("products").update(fields).eq("id", productId);
				if (error) throw error;
			} else {
				const { data, error } = await supabase.from("products").insert(fields).select("id").single();
				if (error) throw error;
				productId = data.id;
			}
			const stockResult = input.stockId ? await supabase.from("stock").update({ quantity: input.quantity }).eq("id", input.stockId) : await supabase.from("stock").insert({
				product_id: productId,
				branch_id: null,
				quantity: input.quantity
			});
			if (stockResult.error) {
				if (!input.id) throw new WarehouseError("STOCK_SAVE_FAILED");
				throw stockResult.error;
			}
		},
		onSettled: () => qc.invalidateQueries({ queryKey: ["warehouse"] })
	});
}
/** Add (row = null) or edit a product together with its central-warehouse quantity. Mount it only while open. */
function ProductFormModal({ row, onClose }) {
	const { t } = useTranslation();
	const save = useSaveProduct();
	const editing = row !== null;
	const [name, setName] = (0, import_react.useState)(row?.product.name ?? "");
	const [sku, setSku] = (0, import_react.useState)(row?.product.sku ?? "");
	const [unit, setUnit] = (0, import_react.useState)(row?.product.unit ?? t("warehouse.inventory.defaultUnit"));
	const [minLevel, setMinLevel] = (0, import_react.useState)(String(row?.product.min_stock_level ?? 0));
	const [quantity, setQuantity] = (0, import_react.useState)(String(row?.quantity ?? 0));
	const [active, setActive] = (0, import_react.useState)(row?.product.is_active ?? true);
	const submit = () => {
		const min = Number(minLevel);
		const qty = Number(quantity);
		const fail = (message) => {
			toast.error(message);
		};
		if (!name.trim() || !sku.trim() || !unit.trim()) return fail(t("warehouse.inventory.requiredFields"));
		if (!Number.isFinite(min) || min < 0 || !Number.isFinite(qty) || qty < 0) return fail(t("warehouse.inventory.invalidNumbers"));
		if (row && qty < row.reserved) return fail(t("warehouse.inventory.belowReserved", { reserved: row.reserved }));
		save.mutate({
			id: row?.product.id,
			stockId: row?.stockId ?? null,
			name: name.trim(),
			sku: sku.trim(),
			unit: unit.trim(),
			min_stock_level: min,
			quantity: qty,
			is_active: active
		}, {
			onSuccess: () => {
				toast.success(t("warehouse.inventory.saved"));
				onClose();
			},
			onError: (error) => toast.error(errorMessage(error, t))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		title: editing ? t("warehouse.inventory.editProduct") : t("warehouse.inventory.addProduct"),
		description: t("warehouse.inventory.formHint"),
		onSubmit: submit,
		busy: save.isPending,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "p-name",
						children: t("warehouse.inventory.name")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "p-name",
						value: name,
						onChange: (e) => setName(e.target.value),
						autoFocus: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "p-sku",
						children: t("warehouse.inventory.sku")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "p-sku",
						dir: "ltr",
						value: sku,
						onChange: (e) => setSku(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "p-unit",
						children: t("warehouse.inventory.unit")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "p-unit",
						value: unit,
						onChange: (e) => setUnit(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "p-qty",
							children: t("warehouse.inventory.quantity")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-qty",
							type: "number",
							min: 0,
							step: "any",
							dir: "ltr",
							value: quantity,
							onChange: (e) => setQuantity(e.target.value)
						}),
						row && row.reserved > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("warehouse.inventory.reservedHint", { reserved: row.reserved })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "p-min",
						children: t("warehouse.inventory.minLevel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "p-min",
						type: "number",
						min: 0,
						step: "any",
						dir: "ltr",
						value: minLevel,
						onChange: (e) => setMinLevel(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "p-active",
						checked: active,
						onCheckedChange: setActive
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "p-active",
						children: t("warehouse.inventory.active")
					})]
				})
			]
		})
	});
}
function InventoryPage() {
	const { t } = useTranslation();
	const { data, isLoading, isError, refetch } = useInventory();
	const [modal, setModal] = (0, import_react.useState)(null);
	const addButton = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		className: "gap-2",
		onClick: () => setModal({ row: null }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}),
			" ",
			t("warehouse.inventory.addProduct")
		]
	});
	const title = t("nav.inventory");
	const subtitle = t("warehouse.inventory.subtitle");
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {});
	if (isError || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title,
		subtitle
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: t("common.error"),
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: () => refetch(),
			children: t("common.retry")
		})
	})] });
	const low = data.filter((r) => r.product.is_active && r.isLow);
	const empty = data.filter((r) => r.product.is_active && r.available <= 0);
	const stateOf = (r) => !r.product.is_active ? "inactive" : r.isLow ? "low" : "ok";
	const columns = [
		{
			key: "sku",
			title: t("warehouse.inventory.sku"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				dir: "ltr",
				children: r.product.sku
			})
		},
		{
			key: "name",
			title: t("warehouse.inventory.name"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: r.product.name
			})
		},
		{
			key: "unit",
			title: t("warehouse.inventory.unit"),
			render: (r) => r.product.unit
		},
		{
			key: "quantity",
			title: t("warehouse.inventory.quantityShort"),
			render: (r) => formatNumber(r.quantity)
		},
		{
			key: "reserved",
			title: t("warehouse.inventory.reserved"),
			render: (r) => formatNumber(r.reserved)
		},
		{
			key: "available",
			title: t("warehouse.inventory.available"),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: r.product.is_active && r.isLow ? "inline-flex items-center gap-1 font-semibold text-destructive" : "",
				children: [r.product.is_active && r.isLow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					size: 14,
					"aria-hidden": "true"
				}), formatNumber(r.available)]
			})
		},
		{
			key: "min",
			title: t("warehouse.inventory.minLevel"),
			render: (r) => formatNumber(r.product.min_stock_level)
		},
		{
			key: "state",
			title: t("warehouse.inventory.state"),
			render: (r) => {
				const state = stateOf(r);
				if (state === "inactive") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "secondary",
					children: t("warehouse.inventory.inactive")
				});
				if (state === "low") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "destructive",
					children: t("warehouse.inventory.low")
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					children: t("warehouse.inventory.ok")
				});
			}
		},
		{
			key: "actions",
			title: "",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				title: t("warehouse.inventory.editProduct"),
				onClick: () => setModal({ row: r }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title,
			subtitle,
			actions: addButton
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "page-content space-y-6",
			children: data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: t("warehouse.inventory.empty"),
				description: t("warehouse.inventory.emptyBody"),
				action: addButton
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("warehouse.inventory.totalProducts"),
							value: formatNumber(data.length),
							icon: Package
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("warehouse.inventory.lowCount"),
							value: formatNumber(low.length),
							icon: TriangleAlert
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							title: t("warehouse.inventory.outCount"),
							value: formatNumber(empty.length),
							icon: PackageX
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: t("warehouse.inventory.list") }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: data,
					columns,
					rowKey: (r) => r.product.id,
					searchText: (r) => `${r.product.name} ${r.product.sku}`,
					filterValue: stateOf,
					filters: [
						{
							value: "low",
							label: t("warehouse.inventory.low")
						},
						{
							value: "ok",
							label: t("warehouse.inventory.ok")
						},
						{
							value: "inactive",
							label: t("warehouse.inventory.inactive")
						}
					]
				})
			] })
		}),
		modal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductFormModal, {
			row: modal.row,
			onClose: () => setModal(null)
		}, modal.row?.product.id ?? "new")
	] });
}
var SplitComponent = InventoryPage;
//#endregion
export { SplitComponent as component };
