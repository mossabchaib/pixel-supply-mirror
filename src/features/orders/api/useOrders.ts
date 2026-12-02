import { useMutation, useQuery, useQueryClient, queryOptions, type QueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { isUuid } from '../lib/format';
import type { OrderStatus } from '../lib/orderStatus';

/* ------------------------------------------------------------------ */
/* Query keys (all start with 'orders' so every agent can invalidate)  */
/* ------------------------------------------------------------------ */
export const orderKeys = {
  all: ['orders'] as const,
  detail: (id: string) => ['orders', 'detail', id] as const,
  items: (id: string) => ['orders', 'items', id] as const,
  purchaseRequests: (id: string) => ['orders', 'purchase-requests', id] as const,
  deliveryNotes: (id: string) => ['orders', 'delivery-notes', id] as const,
  history: (id: string) => ['orders', 'history', id] as const,
  branches: ['orders', 'branches'] as const,
  products: ['orders', 'products'] as const,
};

/** Refresh everything that may display an order (call after any order mutation). */
export function invalidateOrderQueries(qc: QueryClient) {
  return Promise.all(
    ['orders', 'office', 'dashboard', 'warehouse', 'purchasing', 'branch'].map((prefix) =>
      qc.invalidateQueries({ queryKey: [prefix] }),
    ),
  );
}

/* ------------------------------------------------------------------ */
/* Selects                                                             */
/* ------------------------------------------------------------------ */
const ORDER_SELECT = '*, branch:branches(name), creator:profiles!orders_created_by_fkey(full_name)';
const ITEM_SELECT = '*, product:products(name, sku, unit)';

/* ------------------------------------------------------------------ */
/* Reads                                                               */
/* ------------------------------------------------------------------ */
export function orderOptions(id: string | undefined) {
  return queryOptions({
    queryKey: orderKeys.detail(id ?? ''),
    enabled: !!id,
    queryFn: async () => {
      // An invalid id can never match a row: treat it like "not readable".
      if (!isUuid(id)) return null;
      const { data, error } = await supabase.from('orders').select(ORDER_SELECT).eq('id', id).maybeSingle();
      if (error) throw error;
      // RLS hides rows the role may not read: data is null in that case.
      return data;
    },
  });
}

/** One order with branch name and creator name. `data === null` means: not found or not readable (RLS). */
export function useOrder(id: string | undefined) {
  return useQuery(orderOptions(id));
}
export type OrderDetails = NonNullable<ReturnType<typeof useOrder>['data']>;

export function useOrderItems(id: string | undefined) {
  return useQuery({
    queryKey: orderKeys.items(id ?? ''),
    enabled: isUuid(id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('order_items')
        .select(ITEM_SELECT)
        .eq('order_id', id as string)
        .order('id');
      if (error) throw error;
      return data;
    },
  });
}
export type OrderItemDetails = NonNullable<ReturnType<typeof useOrderItems>['data']>[number];

/** Purchase requests linked to the order. RLS: only admin, warehouse_manager, purchasing_officer get rows. */
export function useOrderPurchaseRequests(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: orderKeys.purchaseRequests(id ?? ''),
    enabled: isUuid(id) && enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('purchase_requests')
        .select('id, status, created_at')
        .eq('order_id', id as string)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

/** Delivery notes linked to the order. RLS: admin, warehouse_manager, office_employee, branch_manager (own branch). */
export function useOrderDeliveryNotes(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: orderKeys.deliveryNotes(id ?? ''),
    enabled: isUuid(id) && enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('delivery_notes')
        .select('id, bl_number, status, created_at')
        .eq('order_id', id as string)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

/** Status history from activity_log. RLS: admin only (pass enabled=false for other roles). */
export function useOrderHistory(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: orderKeys.history(id ?? ''),
    enabled: isUuid(id) && enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('activity_log')
        .select('id, created_at, details, actor:profiles!activity_log_user_id_fkey(full_name)')
        .eq('entity', 'orders')
        .eq('action', 'status_changed')
        .eq('entity_id', id as string)
        .order('created_at', { ascending: true });
      if (error) throw error;
      return data;
    },
  });
}

export function useBranches() {
  return useQuery({
    queryKey: orderKeys.branches,
    queryFn: async () => {
      const { data, error } = await supabase.from('branches').select('id, name').eq('is_active', true).order('name');
      if (error) throw error;
      return data;
    },
  });
}

export function useActiveProducts() {
  return useQuery({
    queryKey: orderKeys.products,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, sku, unit')
        .eq('is_active', true)
        .order('name');
      if (error) throw error;
      return data;
    },
  });
}

/** Kept from the original stub. Latest orders visible to the role (RLS applies). */
export function useOrdersOptions(page = 0) {
  return queryOptions({
    queryKey: ['orders', 'orders', page],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from('orders')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(page * 25, page * 25 + 24);
      if (error) throw error;
      return { rows: data, total: count ?? 0 };
    },
  });
}
export function useOrders(page = 0) {
  return useQuery(useOrdersOptions(page));
}

/* ------------------------------------------------------------------ */
/* Writes                                                              */
/* ------------------------------------------------------------------ */
export type OrderItemInput = { product_id: string; requested_qty: number };

/**
 * Change the status of an order.
 * - `from` (optional) guards against concurrent changes: the update only applies if the status is still `from`.
 * - Throws if RLS or the guard blocks the update (Postgres returns 0 rows instead of an error).
 */
export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status, from }: { id: string; status: OrderStatus; from?: OrderStatus }) => {
      let query = supabase.from('orders').update({ status }).eq('id', id);
      if (from) query = query.eq('status', from);
      const { data, error } = await query.select('id');
      if (error) throw error;
      if (!data || data.length === 0) throw new Error('orders.updateBlocked');
    },
    onSettled: () => invalidateOrderQueries(qc),
  });
}

/** Delete an order (RLS: admin, or office employee on own drafts). Items are removed by ON DELETE CASCADE. */
export function useDeleteOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data, error } = await supabase.from('orders').delete().eq('id', id).select('id');
      if (error) throw error;
      if (!data || data.length === 0) throw new Error('orders.deleteBlocked');
    },
    onSettled: () => invalidateOrderQueries(qc),
  });
}

/**
 * Create an order.
 * Flow required by the DB trigger (it notifies the warehouse only on draft -> sent):
 * 1) INSERT order as draft  2) INSERT items (rollback = delete the draft on failure)  3) if `send`, UPDATE status to sent.
 * If step 3 fails the draft is kept and `sent` is false in the result.
 */
export function useCreateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { branch_id: string; notes: string | null; items: OrderItemInput[]; send: boolean }) => {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({ branch_id: input.branch_id, notes: input.notes, status: 'draft' })
        .select('id, order_number')
        .single();
      if (orderError) throw orderError;

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(input.items.map((item) => ({ ...item, order_id: order.id })));
      if (itemsError) {
        await supabase.from('orders').delete().eq('id', order.id);
        throw itemsError;
      }

      if (!input.send) return { order, sent: false, sendFailed: false };

      const { data: updated, error: sendError } = await supabase
        .from('orders')
        .update({ status: 'sent' })
        .eq('id', order.id)
        .eq('status', 'draft')
        .select('id');
      if (sendError || !updated || updated.length === 0) return { order, sent: false, sendFailed: true };
      return { order, sent: true, sendFailed: false };
    },
    onSettled: () => invalidateOrderQueries(qc),
  });
}

/**
 * Edit a draft: notes + items. Only applies while the order is still a draft.
 * Items are upserted (unique order_id + product_id) and removed products are deleted afterwards,
 * so a failure never leaves the order without items.
 */
export function useUpdateDraftOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string; notes: string | null; items: OrderItemInput[] }) => {
      const { data: updated, error: notesError } = await supabase
        .from('orders')
        .update({ notes: input.notes })
        .eq('id', input.id)
        .eq('status', 'draft')
        .select('id');
      if (notesError) throw notesError;
      if (!updated || updated.length === 0) throw new Error('orders.notDraft');

      const { error: upsertError } = await supabase
        .from('order_items')
        .upsert(
          input.items.map((item) => ({ ...item, order_id: input.id })),
          { onConflict: 'order_id,product_id' },
        );
      if (upsertError) throw upsertError;

      const keep = input.items.map((item) => item.product_id).join(',');
      const { error: deleteError } = await supabase
        .from('order_items')
        .delete()
        .eq('order_id', input.id)
        .not('product_id', 'in', `(${keep})`);
      if (deleteError) throw deleteError;
    },
    onSettled: () => invalidateOrderQueries(qc),
  });
}
