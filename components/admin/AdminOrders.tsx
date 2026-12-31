"use client";

import { useCallback, useEffect, useState } from "react";
import type { Order } from "@/types/order";
import SkeletonBlock from "@/components/ui/SkeletonBlock";

const statusActions: Record<Order["status"], { status: Order["status"]; label: string }[]> = {
  Pending: [
    { status: "Confirmed", label: "Confirm order" },
    { status: "Cancelled", label: "Cancel order" },
  ],
  Confirmed: [
    { status: "Shipped", label: "Mark shipped" },
    { status: "Cancelled", label: "Cancel order" },
  ],
  Shipped: [{ status: "Delivered", label: "Mark delivered" }],
  Delivered: [],
  Cancelled: [],
};

async function requestOrders() {
  const response = await fetch("/api/admin/orders");
  const result = await response.json() as { orders?: Order[]; error?: string };
  if (!response.ok) throw new Error(result.error || "Orders could not be loaded.");
  return result.orders ?? [];
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    requestOrders()
      .then((result) => {
        if (active) setOrders(result);
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Orders could not be loaded.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError("");
    try {
      setOrders(await requestOrders());
    } catch (refreshError) {
      setError(refreshError instanceof Error ? refreshError.message : "Orders could not be loaded.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  const updateStatus = async (order: Order, status: Order["status"]) => {
    setUpdatingOrderId(order.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(order.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json() as { order?: Order; error?: string };
      if (!response.ok) throw new Error(result.error || "The order status could not be updated.");
      if (!result.order) throw new Error("The updated order was not returned.");
      setOrders((current) => current.map((item) => item.id === result.order?.id ? result.order : item));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "The order status could not be updated.");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl">Customer orders</h2>
          <p className="mt-1 text-xs text-muted">Showing the latest 100 orders.</p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading || refreshing || updatingOrderId !== null}
          className="rounded-lg border border-foreground px-4 py-2.5 text-xs font-bold disabled:opacity-50"
        >
          {refreshing ? "REFRESHING…" : "REFRESH ORDERS"}
        </button>
      </div>

      {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {loading ? (
        <div aria-busy="true" aria-label="Loading orders" className="space-y-4">
          <SkeletonBlock className="h-48 w-full rounded-xl" />
          <SkeletonBlock className="h-48 w-full rounded-xl" />
        </div>
      ) : orders.length === 0 ? (
        <p className="rounded-xl border border-line bg-white/55 p-6 text-sm text-muted">No orders have been placed yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-xl border border-line bg-white/55 p-5 md:p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <h3 className="font-semibold">Order {order.id}</h3>
                  <p className="mt-1 text-xs text-muted">
                    {new Date(order.createdAt).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1px] ${
                  order.status === "Pending"
                    ? "bg-[#f4ead4] text-[#86602a]"
                    : order.status === "Cancelled"
                      ? "bg-[#f6e8df] text-[#9a5137]"
                      : "bg-[#dce5d5] text-[#4f6445]"
                }`}>
                  {order.status}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold">{order.customer.name}</p>
                  <p><a className="underline" href={`mailto:${order.customer.email}`}>{order.customer.email}</a></p>
                  <p><a className="underline" href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></p>
                  <p className="whitespace-pre-wrap text-muted">{order.customer.address}</p>
                </div>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-3 text-sm">
                      <span>{item.quantity} × {item.name} · {item.color}, size {item.size}</span>
                      <span className="whitespace-nowrap">Rs. {(item.price * item.quantity).toLocaleString("en-PK")}</span>
                    </div>
                  ))}
                  {order.coupon && (
                    <p className="border-t border-line pt-2 text-right text-xs text-green-800">
                      Coupon {order.coupon.code} · Rs. {order.coupon.discountAmount.toLocaleString("en-PK")} off
                    </p>
                  )}
                  <p className="flex justify-between border-t border-line pt-3 font-semibold">
                    <span>Total</span>
                    <span>Rs. {order.total.toLocaleString("en-PK")}</span>
                  </p>
                </div>
              </div>
              {statusActions[order.status].length > 0 && (
                <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-line pt-4">
                  {statusActions[order.status].map((action) => (
                    <button
                      key={action.status}
                      type="button"
                      onClick={() => void updateStatus(order, action.status)}
                      disabled={updatingOrderId !== null}
                      className={`rounded-lg px-4 py-2.5 text-xs font-bold disabled:opacity-50 ${
                        action.status === "Cancelled"
                          ? "border border-[#9a5137] text-[#9a5137]"
                          : "bg-foreground text-white"
                      }`}
                    >
                      {updatingOrderId === order.id ? "UPDATING…" : action.label}
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
