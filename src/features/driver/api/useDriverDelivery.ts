import { queryOptions, useQuery } from "@tanstack/react-query";
import { fetchDriverDelivery } from "./driverApi";

export const driverDeliveryOptions = (driverId: string, id: string) =>
  queryOptions({
    queryKey: ["driver", "delivery", driverId, id],
    queryFn: () => fetchDriverDelivery(driverId, id),
    refetchOnWindowFocus: true,
    refetchInterval: 30_000,
  });

export function useDriverDelivery(driverId: string, id: string) {
  return useQuery(driverDeliveryOptions(driverId, id));
}
