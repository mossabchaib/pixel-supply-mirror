import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';

export type ProfileInput = { full_name: string; phone: string | null };

/** Updates only full_name and phone (the only columns granted to `authenticated`; RLS limits it to own row). */
export function useUpdateProfile(userId: string) {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: async (input: ProfileInput) => {
      const { error } = await supabase.from('profiles').update({ full_name: input.full_name, phone: input.phone }).eq('id', userId);
      if (error) throw error;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['viewer', userId] });
      // The viewer lives in the _authenticated route context, so re-run beforeLoad to refresh header/dashboard names.
      await router.invalidate();
    },
  });
}
