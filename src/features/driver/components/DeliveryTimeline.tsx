import { OrderTimeline } from "@/components/shared/OrderTimeline";
import type { Status } from "@/components/shared/status";
import { useLocale } from "../hooks/useLocale";
import type { DriverDelivery } from "../api/types";

/**
 * assigned -> in transit -> delivered, built on the shared OrderTimeline.
 * Only the delivered date is stored in the database, so other steps have no date.
 * A failed delivery shows assigned -> failed (we do not know if it had left before failing).
 */
export function DeliveryTimeline({ delivery }: { delivery: DriverDelivery }) {
  const locale = useLocale();
  const { status } = delivery;
  const delivered = delivery.deliveredAt
    ? new Date(delivery.deliveredAt).toLocaleString(locale)
    : "";

  const started =
    status === "assigned" ||
    status === "approved" ||
    status === "in_transit" ||
    status === "delivered";
  const inTransit = status === "in_transit" || status === "delivered";

  const events: { status: Status; date: string; completed: boolean }[] =
    status === "failed"
      ? [
          { status: "assigned", date: "", completed: true },
          { status: "failed", date: "", completed: true },
        ]
      : [
          { status: "assigned", date: "", completed: started },
          { status: "in_transit", date: "", completed: inTransit },
          { status: "delivered", date: delivered, completed: status === "delivered" },
        ];

  return <OrderTimeline events={events} />;
}
