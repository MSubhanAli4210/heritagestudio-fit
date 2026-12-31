import { getProductById, getProductPage, getProductPageInRailOrder } from "@/lib/product-catalog";

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  try {
    const productId = searchParams.get("id");
    if (productId) {
      const product = await getProductById(productId);
      return Response.json({
        products: product ? [product] : [],
        page: 1,
        pageSize: 1,
        total: product ? 1 : 0,
      }, { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } });
    }

    const page = Number(searchParams.get("page") ?? 1);
    const pageSize = Number(searchParams.get("pageSize") ?? 24);
    const categories = searchParams.getAll("category")
      .slice(0, 8)
      .map((category) => category.trim())
      .filter((category) => category.length > 0 && category.length <= 60);
    const pageOptions = {
      page,
      pageSize,
      ...(categories.length ? { categories } : {}),
    };
    const result = searchParams.get("order") === "hanger"
      ? await getProductPageInRailOrder(pageOptions)
      : await getProductPage(pageOptions);
    return Response.json(result, { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } });
  } catch (error) {
    console.error("Could not retrieve the product catalog:", error);
    return Response.json({ error: "The product catalog is temporarily unavailable." }, { status: 503 });
  }
}
