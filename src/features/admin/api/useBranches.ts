import { useQuery,queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useBranchesOptions(page=0) { return queryOptions({ queryKey:['admin','branches',page],queryFn:async()=>{ const {data,error,count}=await supabase.from('branches').select('*',{count:'exact'}).order('id').range(page*25,page*25+24);if(error)throw error;return {rows:data,total:count??0}; } }); }
export function useBranches(page=0) { return useQuery(useBranchesOptions(page)); }
