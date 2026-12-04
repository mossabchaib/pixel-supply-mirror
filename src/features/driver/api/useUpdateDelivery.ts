import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverUpdateDelivery } from "./driverApi";
import type { DriverUpdateInput } from "./types";

/**
 * Calls the rpc and then refreshes everything the triggers may have changed.
 * onSettled (not onSuccess) so that a rejected transition also refetches the real state.
 * The promise is awaited, so the mutation stays pending (buttons disabled) until the new state is loaded.
 */
export function useUpdateDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: DriverUpdateInput) => driverUpdateDelivery(input),
    onSettled: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["driver"] }),
        qc.invalidateQueries({ queryKey: ["notifications"] }),
      ]);
    },
  });
}
