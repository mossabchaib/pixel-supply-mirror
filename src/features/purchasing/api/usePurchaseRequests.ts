import { useQuery,queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function usePurchaseRequestsOptions(page=0) { return queryOptions({ queryKey:['purchasing','purchase_requests',page],queryFn:async()=>{ const {data,error,count}=await supabase.from('purchase_requests').select('*',{count:'exact'}).order('id').range(page*25,page*25+24);if(error)throw error;return {rows:data,total:count??0}; } }); }
export function usePurchaseRequests(page=0) { return useQuery(usePurchaseRequestsOptions(page)); }
