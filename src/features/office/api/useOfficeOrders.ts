import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { WebRole } from '@/config/access';

/**
 * Orders for the office list. RLS lets office employees read every order,
 * so an office employee is filtered to created_by = own id; admin sees all.
 */
export function useOfficeOrders(userId: string, role: WebRole) {
  return useQuery({
    queryKey: ['office', 'orders', role === 'admin' ? 'all' : userId],
    queryFn: async () => {
      let query = supabase
        .from('orders')
        .select('id, order_number, status, created_at, branch:branches(name), order_items(count)')
        .order('created_at', { ascending: false });
      if (role !== 'admin') query = query.eq('created_by', userId);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}
export type OfficeOrderRow = NonNullable<ReturnType<typeof useOfficeOrders>['data']>[number];
