import type { Database } from '@/integrations/supabase/types';

export type OrderStatus = Database['public']['Enums']['order_status'];

/** The fixed happy-path flow of an order (used by the timeline). */
export const orderFlow = [
  'draft',
  'sent',
  'under_review',
  'approved',
  'preparing',
  'ready_for_delivery',
  'assigned_to_driver',
  'in_delivery',
  'delivered',
] as const satisfies readonly OrderStatus[];

/** States that sit outside the happy-path flow. */
export const offFlowStatuses = ['rejected', 'cancelled', 'awaiting_purchase'] as const satisfies readonly OrderStatus[];

export type OffFlowStatus = (typeof offFlowStatuses)[number];

export function isOffFlow(status: OrderStatus): status is OffFlowStatus {
  return (offFlowStatuses as readonly OrderStatus[]).includes(status);
}

/** Orders that are neither draft nor finished (delivered / rejected / cancelled). */
export const inProgressStatuses: readonly OrderStatus[] = [
  'sent',
  'under_review',
  'approved',
  'awaiting_purchase',
  'preparing',
  'ready_for_delivery',
  'assigned_to_driver',
  'in_delivery',
];

export const allOrderStatuses: readonly OrderStatus[] = [
  'draft',
  'sent',
  'under_review',
  'approved',
  'awaiting_purchase',
  'preparing',
  'ready_for_delivery',
  'assigned_to_driver',
  'in_delivery',
  'delivered',
  'rejected',
  'cancelled',
];
