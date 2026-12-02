
import { useState, type ComponentType } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Ban,
  Pencil,
  Send,
  Trash2,
  type LucideIcon,
  ChevronDown,
  MoreHorizontal,
  Loader2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import type { WebRole } from "@/config/access";
import { useViewer } from "@/features/auth/hooks/useViewer";
import type { Viewer } from "@/features/auth/api/viewer";
import {
  useDeleteOrder,
  useOrderItems,
  useUpdateOrderStatus,
  type OrderDetails,
  type OrderItemDetails,
} from "../api/useOrders";
import { errorText } from "../lib/errors";
import type { OrderStatus } from "../lib/orderStatus";
import { EditOrderDialog } from "./EditOrderDialog";

type T = ReturnType<typeof useTranslation>["t"];

export type OrderActionContext = {
  order: OrderDetails;
  items: OrderItemDetails[];
  viewer: Viewer;
  t: T;
  updateStatus: (to: OrderStatus, successMessage: string) => Promise<void>;
  deleteOrder: () => Promise<void>;
};

export type OrderActionDef = {
  id: string;
  labelKey: string;
  icon: LucideIcon;
  variant?: "default" | "outline" | "destructive" | "secondary";
  isAvailable?: (ctx: OrderActionContext) => boolean;
  needsItems?: boolean;
  confirm?: {
    titleKey: string;
    descriptionKey: string;
  };
  run?: (ctx: OrderActionContext) => Promise<void>;
  Dialog?: ComponentType<{ ctx: OrderActionContext; onClose: () => void }>;
};

export type OrderActionMap = Partial<
  Record<WebRole, Partial<Record<OrderStatus, OrderActionDef[]>>>
>;

const isOwnerOrAdmin = (ctx: OrderActionContext) =>
  ctx.viewer.role === "admin" ||
  ctx.order.created_by === ctx.viewer.userId;

const sendAction: OrderActionDef = {
  id: "send",
  labelKey: "orders.actions.send",
  icon: Send,
  needsItems: true,
  isAvailable: isOwnerOrAdmin,
  run: async (ctx) => {
    if (ctx.items.length === 0) throw new Error("orders.noItems");
    await ctx.updateStatus(
      "sent",
      ctx.t("orders.toast.sent")
    );
  },
};

const EditDialog: OrderActionDef["Dialog"] = ({ ctx, onClose }) => (
  <EditOrderDialog
    order={ctx.order}
    items={ctx.items}
    onClose={onClose}
  />
);

const editAction: OrderActionDef = {
  id: "edit",
  labelKey: "orders.actions.edit",
  icon: Pencil,
  variant: "outline",
  needsItems: true,
  isAvailable: isOwnerOrAdmin,
  Dialog: EditDialog,
};

const cancelAction: OrderActionDef = {
  id: "cancel",
  labelKey: "orders.actions.cancel",
  icon: Ban,
  variant: "outline",
  isAvailable: isOwnerOrAdmin,
  confirm: {
    titleKey: "orders.confirm.cancelTitle",
    descriptionKey: "orders.confirm.cancelBody",
  },
  run: (ctx) =>
    ctx.updateStatus(
      "cancelled",
      ctx.t("orders.toast.cancelled")
    ),
};

const deleteAction: OrderActionDef = {
  id: "delete",
  labelKey: "orders.actions.delete",
  icon: Trash2,
  variant: "destructive",
  isAvailable: isOwnerOrAdmin,
  confirm: {
    titleKey: "orders.confirm.deleteTitle",
    descriptionKey: "orders.confirm.deleteBody",
  },
  run: (ctx) => ctx.deleteOrder(),
};

const officeActions: Partial<Record<OrderStatus, OrderActionDef[]>> = {
  draft: [sendAction, editAction, cancelAction, deleteAction],
  sent: [cancelAction],
};

export const orderActionMap: OrderActionMap = {
  admin: officeActions,
  office_employee: officeActions,
};

export function OrderActions({ order }: { order: OrderDetails }) {
  const { t } = useTranslation();
  const viewer = useViewer();
  const navigate = useNavigate();
  const itemsQuery = useOrderItems(order.id);
  const updateStatus = useUpdateOrderStatus();
  const deleteOrder = useDeleteOrder();

  const [confirming, setConfirming] = useState<OrderActionDef | null>(null);
  const [dialog, setDialog] = useState<OrderActionDef | null>(null);
  const [runningId, setRunningId] = useState<string | null>(null);

  const ctx: OrderActionContext = {
    order,
    items: itemsQuery.data ?? [],
    viewer,
    t,
    updateStatus: async (to, successMessage) => {
      await updateStatus.mutateAsync({
        id: order.id,
        status: to,
        from: order.status,
      });
      toast.success(successMessage);
    },
    deleteOrder: async () => {
      await deleteOrder.mutateAsync(order.id);
      toast.success(
        t("orders.toast.deleted")
      );
      await navigate({ to: "/office/orders" });
    },
  };

  const actions = (
    orderActionMap[viewer.role]?.[order.status] ?? []
  ).filter((a) => a.isAvailable?.(ctx) ?? true);

  if (actions.length === 0) return null;

  const execute = async (action: OrderActionDef) => {
    if (!action.run) return;

    setRunningId(action.id);

    try {
      await action.run(ctx);
    } catch (e) {
      toast.error(
        errorText(
          t,
          e,
          t("orders.toast.actionFailed")
        )
      );
    } finally {
      setRunningId(null);
      setConfirming(null);
    }
  };

  const onClick = (action: OrderActionDef) => {
    if (action.Dialog) setDialog(action);
    else if (action.confirm) setConfirming(action);
    else void execute(action);
  };

  const DialogComponent = dialog?.Dialog;

  const primaryActions = actions.filter(
    (action) => action.id === "send"
  );

  const secondaryActions = actions.filter(
    (action) => action.id !== "send"
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">

        {/* Primary Actions */}
        {primaryActions.map((action) => {
          const Icon = action.icon;
          const disabled =
            runningId !== null ||
            (action.needsItems === true && !itemsQuery.isSuccess);

          return (
            <Button
              key={action.id}
              disabled={disabled}
              onClick={() => onClick(action)}
              className="h-10 gap-2 rounded-xl px-4 shadow-sm"
            >
              {runningId === action.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
              {t(action.labelKey)}
            </Button>
          );
        })}

        {/* Secondary Actions */}
        {secondaryActions.map((action) => {
          const Icon = action.icon;
          const isDelete = action.id === "delete";
          const disabled =
            runningId !== null ||
            (action.needsItems === true && !itemsQuery.isSuccess);

          return (
            <Button
              key={action.id}
              variant={action.variant ?? "outline"}
              disabled={disabled}
              onClick={() => onClick(action)}
              className={`h-10 gap-2 rounded-xl px-3 ${
                isDelete ? "border-destructive/20" : ""
              }`}
            >
              <Icon
                className={`h-4 w-4 ${
                  isDelete ? "text-destructive" : ""
                }`}
              />
              <span className="hidden sm:inline">
                {t(action.labelKey)}
              </span>
            </Button>
          );
        })}
      </div>

      {/* Confirmation Dialog */}
      {confirming?.confirm && (
        <ConfirmDialog
          open
          onOpenChange={(open) => !open && setConfirming(null)}
          title={t(confirming.confirm.titleKey)}
          description={t(confirming.confirm.descriptionKey)}
          busy={runningId !== null}
          onConfirm={() => void execute(confirming)}
        />
      )}

      {/* Custom Dialog */}
      {DialogComponent && (
        <DialogComponent
          ctx={ctx}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}
