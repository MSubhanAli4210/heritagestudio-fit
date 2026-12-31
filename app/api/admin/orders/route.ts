import { getAdminApiError } from "@/lib/authorization";
import { getDatabase } from "@/lib/mongodb";
import type { Order } from "@/types/order";

type StoredOrder = Order & { visitorTokenHash: string; userId?: string };

export async function GET() {
  const accessError = await getAdminApiError();
  if (accessError) return accessError;

  try {
    const orders = await (await getDatabase())
      .collection<StoredOrder>("orders")
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .project({ visitorTokenHash: 0, userId: 0, _id: 0 })
      .toArray();

    return Response.json({ orders });
  } catch (error) {
    console.error("Could not load admin orders:", error);
    return Response.json({ error: "Orders are temporarily unavailable." }, { status: 503 });
  }
}
