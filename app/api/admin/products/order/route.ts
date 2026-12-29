import { z } from "zod";
import { getAdminApiError } from "@/lib/authorization";
import { getDatabase } from "@/lib/mongodb";
import {
  getProducts,
  orderProductsForRail,
  RAIL_PRODUCT_ORDER_ID,
} from "@/lib/product-catalog";

type RailProductOrderRecord = {
  _id: string;
  productIds: string[];
  updatedAt: string;
};

const productOrderSchema = z.object({
  productIds: z.array(z.string().trim().min(1).max(100)).min(1),
});

export async function PUT(request: Request) {
  const accessError = await getAdminApiError();
  if (accessError) return accessError;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid product order." }, { status: 400 });
  }

  const parsed = productOrderSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Provide a valid order for the product list." }, { status: 400 });
  }

  const productIds = parsed.data.productIds;
  if (new Set(productIds).size !== productIds.length) {
    return Response.json({ error: "Each product can only appear once in the order." }, { status: 400 });
  }

  try {
    const products = await getProducts({ includeInactive: true });
    const currentIds = new Set(products.map((product) => product.id));
    if (
      productIds.length !== currentIds.size ||
      productIds.some((id) => !currentIds.has(id))
    ) {
      return Response.json(
        { error: "The product list changed. Reload the admin page and try again." },
        { status: 409 },
      );
    }

    await (await getDatabase())
      .collection<RailProductOrderRecord>("catalogSettings")
      .updateOne(
        { _id: RAIL_PRODUCT_ORDER_ID },
        {
          $set: {
            productIds,
            updatedAt: new Date().toISOString(),
          },
        },
        { upsert: true },
      );

    return Response.json({ products: orderProductsForRail(products, productIds) });
  } catch (error) {
    console.error("Could not save product rail order:", error);
    return Response.json({ error: "The hanger rail order could not be saved." }, { status: 503 });
  }
}
