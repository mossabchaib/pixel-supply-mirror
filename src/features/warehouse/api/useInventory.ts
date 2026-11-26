import { useQuery,queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useInventoryOptions(page=0) { return queryOptions({ queryKey:['warehouse','stock',page],queryFn:async()=>{ const {data,error,count}=await supabase.from('stock').select('*',{count:'exact'}).order('id').range(page*25,page*25+24);if(error)throw error;return {rows:data,total:count??0}; } }); }
export function useInventory(page=0) { return useQuery(useInventoryOptions(page)); }
