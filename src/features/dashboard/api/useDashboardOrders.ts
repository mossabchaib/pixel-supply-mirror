import { useQuery,queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useDashboardOrdersOptions(page=0) { return queryOptions({ queryKey:['dashboard','orders',page],queryFn:async()=>{ const {data,error,count}=await supabase.from('orders').select('*',{count:'exact'}).order('id').range(page*25,page*25+24);if(error)throw error;return {rows:data,total:count??0}; } }); }
export function useDashboardOrders(page=0) { return useQuery(useDashboardOrdersOptions(page)); }
