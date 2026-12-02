import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

type OrderStatus = Database['public']['Enums']['order_status'];
type PurchaseStatus = Database['public']['Enums']['purchase_status'];
type DeliveryStatus = Database['public']['Enums']['delivery_status'];

export type DashboardOrderRow = {
  id: string;
  order_number: string;
  status: OrderStatus;
  created_at: string;
  branches: { name: string } | null;
};

const ORDER_COLUMNS = 'id,order_number,status,created_at,branches(name)';

async function countOrders(statuses: OrderStatus[], createdBy?: string) {
  let q = supabase.from('orders').select('id', { count: 'exact', head: true }).in('status', statuses);
  if (createdBy) q = q.eq('created_by', createdBy);
  const { count, error } = await q;
  if (error) throw error;
  return count ?? 0;
}

/** Admin: totals, recent orders and chart data (last 30 days). */
export function useAdminDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'admin'],
    queryFn: async () => {
      const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const [recent, series, total, open, delivered, purchases] = await Promise.all([
        supabase.from('orders').select(ORDER_COLUMNS).order('created_at', { ascending: false }).limit(20),
        supabase.from('orders').select('status,created_at').gte('created_at', since).limit(1000),
        supabase.from('orders').select('id', { count: 'exact', head: true }),
        supabase
          .from('orders')
          .select('id', { count: 'exact', head: true })
          .in('status', ['sent', 'under_review', 'approved', 'awaiting_purchase', 'preparing', 'ready_for_delivery', 'assigned_to_driver', 'in_delivery']),
        supabase.from('orders').select('id', { count: 'exact', head: true }).eq('status', 'delivered'),
        supabase.from('purchase_requests').select('id', { count: 'exact', head: true }).in('status', ['pending', 'in_progress']),
      ]);
      for (const r of [recent, series, total, open, delivered, purchases]) if (r.error) throw r.error;

      const byStatus: Record<string, number> = {};
      const byDay: Record<string, number> = {};
      for (let i = 6; i >= 0; i--) byDay[new Date(Date.now() - i * 86400000).toISOString().slice(0, 10)] = 0;
      for (const o of series.data ?? []) {
        byStatus[o.status] = (byStatus[o.status] ?? 0) + 1;
        const day = o.created_at.slice(0, 10);
        if (day in byDay) byDay[day] += 1;
      }
      return {
        totals: {
          total: total.count ?? 0,
          open: open.count ?? 0,
          delivered: delivered.count ?? 0,
          openPurchases: purchases.count ?? 0,
        },
        recent: (recent.data ?? []) as unknown as DashboardOrderRow[],
        byStatus: Object.entries(byStatus).map(([status, count]) => ({ status: status as OrderStatus, count })),
        byDay: Object.entries(byDay).map(([day, count]) => ({ day, count })),
      };
    },
  });
}

/** Warehouse manager: orders waiting for stock check + workload counters. */
export function useWarehouseDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'warehouse'],
    queryFn: async () => {
      const [incoming, sent, review, awaiting, preparing, ready] = await Promise.all([
        supabase.from('orders').select(ORDER_COLUMNS).in('status', ['sent', 'under_review']).order('created_at', { ascending: true }).limit(50),
        countOrders(['sent']),
        countOrders(['under_review']),
        countOrders(['awaiting_purchase']),
        countOrders(['preparing']),
        countOrders(['ready_for_delivery']),
      ]);
      if (incoming.error) throw incoming.error;
      return {
        incoming: (incoming.data ?? []) as unknown as DashboardOrderRow[],
        counts: { sent, review, awaiting, preparing, ready },
      };
    },
  });
}

/** Office employee: only the orders created by the current user (RLS lets office read all orders). */
export function useOfficeDashboard(userId: string) {
  return useQuery({
    queryKey: ['dashboard', 'office', userId],
    queryFn: async () => {
      const [mine, drafts, inProgress, delivered, rejected] = await Promise.all([
        supabase.from('orders').select(ORDER_COLUMNS).eq('created_by', userId).order('created_at', { ascending: false }).limit(50),
        countOrders(['draft'], userId),
        countOrders(['sent', 'under_review', 'approved', 'awaiting_purchase', 'preparing', 'ready_for_delivery', 'assigned_to_driver', 'in_delivery'], userId),
        countOrders(['delivered'], userId),
        countOrders(['rejected'], userId),
      ]);
      if (mine.error) throw mine.error;
      return {
        mine: (mine.data ?? []) as unknown as DashboardOrderRow[],
        counts: { drafts, inProgress, delivered, rejected },
      };
    },
  });
}

export type DashboardPurchaseRow = {
  id: string;
  status: PurchaseStatus;
  created_at: string;
  orders: { order_number: string } | null;
};

/** Purchasing officer: open purchase requests. */
export function usePurchasingDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'purchasing'],
    queryFn: async () => {
      const [open, pending, inProgress, purchased] = await Promise.all([
        supabase
          .from('purchase_requests')
          .select('id,status,created_at,orders(order_number)')
          .in('status', ['pending', 'in_progress'])
          .order('created_at', { ascending: true })
          .limit(50),
        supabase.from('purchase_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('purchase_requests').select('id', { count: 'exact', head: true }).eq('status', 'in_progress'),
        supabase.from('purchase_requests').select('id', { count: 'exact', head: true }).eq('status', 'purchased'),
      ]);
      for (const r of [open, pending, inProgress, purchased]) if (r.error) throw r.error;
      return {
        open: (open.data ?? []) as unknown as DashboardPurchaseRow[],
        counts: { pending: pending.count ?? 0, inProgress: inProgress.count ?? 0, purchased: purchased.count ?? 0 },
      };
    },
  });
}

export type DashboardDeliveryRow = {
  id: string;
  bl_number: string;
  status: DeliveryStatus;
  created_at: string;
  orders: { order_number: string } | null;
};

/** Branch manager: delivery notes of own branch (RLS-scoped). */
export function useBranchDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'branch'],
    queryFn: async () => {
      const [rows, ...counts] = await Promise.all([
        supabase
          .from('delivery_notes')
          .select('id,bl_number,status,created_at,orders(order_number)')
          .order('created_at', { ascending: false })
          .limit(50),
        ...(['pending', 'approved', 'assigned', 'in_transit', 'delivered'] as DeliveryStatus[]).map((s) =>
          supabase.from('delivery_notes').select('id', { count: 'exact', head: true }).eq('status', s),
        ),
      ]);
      for (const r of [rows, ...counts]) if (r.error) throw r.error;
      const [pending, approved, assigned, inTransit, delivered] = counts.map((c) => c.count ?? 0);
      return {
        rows: (rows.data ?? []) as unknown as DashboardDeliveryRow[],
        counts: { pending, approved, assigned, inTransit, delivered },
      };
    },
  });
}
