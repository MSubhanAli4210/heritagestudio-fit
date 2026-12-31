import type { OrderStatus } from "@/types/order";

export type StoredOrderStatus = OrderStatus | "Received" | "Processing";

export function normalizeOrderStatus(status: StoredOrderStatus): OrderStatus {
  if (status === "Received") return "Pending";
  if (status === "Processing") return "Confirmed";
  return status;
}

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["Shipped", "Cancelled"],
  Shipped: ["Delivered"],
  Delivered: [],
  Cancelled: [],
};

export function canTransitionOrderStatus(current: OrderStatus, next: OrderStatus) {
  return allowedTransitions[current].includes(next);
}
