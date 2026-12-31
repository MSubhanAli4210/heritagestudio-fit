import { connection } from "next/server";
import ClothingRail from "@/components/showroom/ClothingRail";
import CreationsGallery from "@/components/home/CreationsGallery";
import { getProducts, getRailProductOrder, orderProductsForRail } from "@/lib/product-catalog";

export default async function HomeCatalog() {
  await connection();
  const [products, railOrder] = await Promise.all([getProducts(), getRailProductOrder()]);
  const railProducts = orderProductsForRail(products, railOrder);
  const pageSize = 24;

  return (
    <>
      <ClothingRail products={railProducts} />
      <CreationsGallery
        initialProducts={railProducts.slice(0, pageSize)}
        initialPage={1}
        pageSize={pageSize}
        total={railProducts.length}
      />
    </>
  );
}
