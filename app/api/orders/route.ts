import { randomUUID } from "node:crypto";
import { getDatabase, getMongoClient } from "@/lib/mongodb";
import { orderRequestSchema } from "@/lib/order-schema";
import { getOrCreateVisitorToken, hashVisitorToken } from "@/lib/visitor-token";
import { consumeRateLimit } from "@/lib/rate-limit";
import { getCurrentSession } from "@/lib/authorization";
import { CheckoutQuoteError, createCheckoutQuote } from "@/lib/checkout-pricing";
import { sendOrderNotification } from "@/lib/order-notifications";
import { consumeGuestEmailVerification } from "@/lib/guest-email-verification";
import { getSizeInventoryQuantity } from "@/lib/product-inventory";
import { normalizeOrderStatus, type StoredOrderStatus } from "@/lib/order-status";
import type { Order, OrderInventoryReservation } from "@/types/order";
import type { Product } from "@/data/products";

type StoredOrder = Omit<Order, "status"> & {
  status: StoredOrderStatus;
  visitorTokenHash: string;
  userId?: string;
  inventoryReservations?: OrderInventoryReservation[];
};
type ProductInventoryRecord = Pick<Product, "id" | "sizeInventory">;

class InsufficientInventoryError extends Error {}

export async function GET() {
  try {
    const database = await getDatabase();
    const session = await getCurrentSession();
    const query = session?.user.emailVerified
      ? { userId: session.user.id }
      : { visitorTokenHash: hashVisitorToken(await getOrCreateVisitorToken()) };

    const orders = await database
      .collection<StoredOrder>("orders")
      .find(query)
      .sort({ createdAt: -1 })
      .limit(50)
      .project({ visitorTokenHash: 0, userId: 0, inventoryReservations: 0, _id: 0 })
      .toArray();

    return Response.json({
      orders: orders.map(({ status, ...order }) => ({
        ...order,
        status: normalizeOrderStatus(status),
      })),
    });
  } catch (error) {
    console.error("Could not retrieve orders:", error);
    return Response.json({ error: "Orders are temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid order request." }, { status: 400 });
  }

  const parsed = orderRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Please check your delivery information and bag contents." }, { status: 400 });
  }

  for (const requestedItem of parsed.data.items) {
    if (requestedItem.customDesign) {
      const designUrl = new URL(requestedItem.customDesign.imageUrl);
      if (
        !requestedItem.customDesign.publicId.startsWith("heuristicstudio/designs/") ||
        designUrl.protocol !== "https:" ||
        designUrl.hostname !== "res.cloudinary.com" ||
        !designUrl.pathname.includes(`/${requestedItem.customDesign.publicId}`)
      ) {
        return Response.json({ error: "The uploaded design is invalid." }, { status: 400 });
      }
    }
  }

  let quote;
  try {
    quote = await createCheckoutQuote(parsed.data.items, parsed.data.couponCode);
  } catch (error) {
    if (error instanceof CheckoutQuoteError) {
      return Response.json({ error: error.message }, { status: 400 });
    }
    console.error("Could not calculate order pricing:", error);
    return Response.json({ error: "Pricing is temporarily unavailable." }, { status: 503 });
  }

  try {
    const visitorToken = await getOrCreateVisitorToken();
    const session = await getCurrentSession();
    const rateLimit = await consumeRateLimit(visitorToken, "order", 3, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Order limit reached. Please contact the studio if you need help." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } }
      );
    }

    const verified = await consumeGuestEmailVerification(visitorToken, parsed.data.customer.email);
    if (!verified) {
      return Response.json(
        { error: "Verify your email address before placing your order." },
        { status: 403 }
      );
    }

    const publicOrder: Order = {
      id: `HS-${randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "Pending",
      customer: parsed.data.customer,
      items: quote.items.map((item) => ({ ...item, id: randomUUID() })),
      total: quote.total,
      ...(quote.couponCode
        ? { coupon: { code: quote.couponCode, discountAmount: quote.couponDiscount } }
        : {}),
    };

    const requestedInventory = new Map<string, { productId: string; size: string; quantity: number }>();
    for (const item of parsed.data.items) {
      const key = JSON.stringify([item.productId, item.size]);
      const current = requestedInventory.get(key);
      requestedInventory.set(key, {
        productId: item.productId,
        size: item.size,
        quantity: (current?.quantity ?? 0) + item.quantity,
      });
    }

    const database = await getDatabase();
    const client = getMongoClient();
    const transaction = client.startSession();
    try {
      await transaction.withTransaction(async () => {
        const products = database.collection<ProductInventoryRecord>("products");
        const inventoryReservations: OrderInventoryReservation[] = [];
        for (const { productId, size, quantity } of requestedInventory.values()) {
          const product = await products.findOne(
            { id: productId },
            { projection: { sizeInventory: 1 }, session: transaction }
          );
          if (!product || product.sizeInventory == null) continue;

          const availableQuantity = getSizeInventoryQuantity(product.sizeInventory, size) ?? 0;
          if (availableQuantity < quantity) {
            throw new InsufficientInventoryError(
              availableQuantity === 0
                ? `Size ${size} is sold out. Please update your bag.`
                : `Only ${availableQuantity} of size ${size} remain. Please update your bag.`
            );
          }

          const update = await products.updateOne(
            {
              id: productId,
              sizeInventory: { $elemMatch: { size, quantity: { $gte: quantity } } },
            },
            { $inc: { "sizeInventory.$[selectedSize].quantity": -quantity } },
            {
              arrayFilters: [{ "selectedSize.size": size, "selectedSize.quantity": { $gte: quantity } }],
              session: transaction,
            }
          );
          if (update.modifiedCount !== 1) {
            throw new InsufficientInventoryError(`Size ${size} is no longer available. Please update your bag.`);
          }
          inventoryReservations.push({ productId, size, quantity });
        }

        await database.collection<StoredOrder>("orders").insertOne({
          ...publicOrder,
          visitorTokenHash: hashVisitorToken(visitorToken),
          inventoryReservations,
          ...(session?.user.emailVerified ? { userId: session.user.id } : {}),
        }, { session: transaction });
      });
    } finally {
      await transaction.endSession();
    }

    try {
      await sendOrderNotification(publicOrder);
    } catch (error) {
      console.error("Order was saved, but the notification email could not be sent:", error);
    }

    return Response.json({ order: publicOrder }, { status: 201 });
  } catch (error) {
    if (error instanceof InsufficientInventoryError) {
      return Response.json({ error: error.message }, { status: 409 });
    }
    console.error("Could not save order:", error);
    return Response.json({ error: "We could not place your order. Please try again." }, { status: 503 });
  }
}
