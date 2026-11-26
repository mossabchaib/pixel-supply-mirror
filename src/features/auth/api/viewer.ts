import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { isWebRole, type WebRole } from '@/config/access';
import type { Database } from '@/integrations/supabase/types';
export type Viewer = { userId: string; email: string; role: WebRole; profile: Database['public']['Tables']['profiles']['Row'] };
export const viewerOptions = (userId: string, email: string) => queryOptions({ queryKey: ['viewer',userId], staleTime: 30_000, queryFn: async (): Promise<Viewer> => {
 const [p,r] = await Promise.all([supabase.from('profiles').select('*').eq('id',userId).single(),supabase.from('user_roles').select('role').eq('user_id',userId).single()]);
 if(p.error || r.error || !p.data?.is_active || !r.data || !isWebRole(r.data.role)) throw new Error('auth.blocked');
 return { userId, email, role:r.data.role, profile:p.data };
} });
