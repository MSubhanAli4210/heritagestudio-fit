import { z } from "zod";
import { getAdminApiError } from "@/lib/authorization";
import { getDatabase, getMongoClient } from "@/lib/mongodb";
import { canTransitionOrderStatus, normalizeOrderStatus, type StoredOrderStatus } from "@/lib/order-status";
import type { Order, OrderInventoryReservation, OrderStatus } from "@/types/order";
import type { Product } from "@/data/products";

type StoredOrder = Omit<Order, "status"> & {
  status: StoredOrderStatus;
  visitorTokenHash: string;
  userId?: string;
  inventoryReservations?: OrderInventoryReservation[];
};
type ProductInventoryRecord = Pick<Product, "id" | "sizeInventory">;

class OrderStatusUpdateError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

const updateStatusSchema = z.object({
  status: z.enum(["Confirmed", "Shipped", "Delivered", "Cancelled"]),
});

async function restoreInventory(
  database: Awaited<ReturnType<typeof getDatabase>>,
  session: ReturnType<ReturnType<typeof getMongoClient>["startSession"]>,
  reservations: OrderInventoryReservation[],
) {
  const products = database.collection<ProductInventoryRecord>("products");

  for (const reservation of reservations) {
    const result = await products.updateOne(
      {
        id: reservation.productId,
        sizeInventory: { $elemMatch: { size: reservation.size } },
      },
      { $inc: { "sizeInventory.$[reservedSize].quantity": reservation.quantity } },
      {
        arrayFilters: [{ "reservedSize.size": reservation.size }],
        session,
      }
    );

    if (result.modifiedCount !== 1) {
      throw new OrderStatusUpdateError(
        `Cannot cancel this order because stock tracking for size ${reservation.size} is no longer available. Restore tracking before retrying.`,
        409
      );
    }
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const accessError = await getAdminApiError();
  if (accessError) return accessError;

  const { id } = await params;
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid order status update." }, { status: 400 });
  }

  const parsed = updateStatusSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Choose a valid next order status." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    const session = getMongoClient().startSession();
    let updatedOrder: StoredOrder | undefined;

    try {
      await session.withTransaction(async () => {
        const collection = database.collection<StoredOrder>("orders");
        const order = await collection.findOne({ id }, { session });
        if (!order) throw new OrderStatusUpdateError("Order not found.", 404);

        const currentStatus = normalizeOrderStatus(order.status);
        const nextStatus: OrderStatus = parsed.data.status;
        if (!canTransitionOrderStatus(currentStatus, nextStatus)) {
          throw new OrderStatusUpdateError(
            `An order cannot move from ${currentStatus} to ${nextStatus}.`,
            409
          );
        }

        if (nextStatus === "Cancelled" && order.inventoryReservations?.length) {
          await restoreInventory(database, session, order.inventoryReservations);
        }

        const result = await collection.updateOne(
          { id, status: order.status },
          { $set: { status: nextStatus } },
          { session }
        );
        if (result.modifiedCount !== 1) {
          throw new OrderStatusUpdateError("The order changed before this update. Refresh and try again.", 409);
        }

        updatedOrder = { ...order, status: nextStatus };
      });
    } finally {
      await session.endSession();
    }

    if (!updatedOrder) {
      throw new Error("Order status transaction completed without an updated order.");
    }

    const order: Order = {
      id: updatedOrder.id,
      createdAt: updatedOrder.createdAt,
      status: normalizeOrderStatus(updatedOrder.status),
      customer: updatedOrder.customer,
      items: updatedOrder.items,
      total: updatedOrder.total,
      ...(updatedOrder.coupon ? { coupon: updatedOrder.coupon } : {}),
    };
    return Response.json({ order });
  } catch (error) {
    if (error instanceof OrderStatusUpdateError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("Could not update order status:", error);
    return Response.json({ error: "The order status could not be updated." }, { status: 503 });
  }
}
