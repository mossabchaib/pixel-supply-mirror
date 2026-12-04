import { queryOptions, useQuery } from "@tanstack/react-query";
import { fetchDriverDeliveries } from "./driverApi";

export const driverDeliveriesOptions = (driverId: string) =>
  queryOptions({
    queryKey: ["driver", "deliveries", driverId],
    queryFn: () => fetchDriverDeliveries(driverId),
    refetchOnWindowFocus: true,
    refetchInterval: 30_000,
  });

export function useDriverDeliveries(driverId: string) {
  return useQuery(driverDeliveriesOptions(driverId));
}
