import { useQuery,queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useDeliveriesOptions(page=0) { return queryOptions({ queryKey:['branch','delivery_notes',page],queryFn:async()=>{ const {data,error,count}=await supabase.from('delivery_notes').select('*',{count:'exact'}).order('id').range(page*25,page*25+24);if(error)throw error;return {rows:data,total:count??0}; } }); }
export function useDeliveries(page=0) { return useQuery(useDeliveriesOptions(page)); }
