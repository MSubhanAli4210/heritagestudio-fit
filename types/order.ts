import type { CartItem } from "./cart";

export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";

export type OrderInventoryReservation = {
  productId: string;
  size: string;
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: CartItem[];
  total: number;
  coupon?: {
    code: string;
    discountAmount: number;
  };
};