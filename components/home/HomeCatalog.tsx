import { connection } from "next/server";
import ClothingRail from "@/components/showroom/ClothingRail";
import CreationsGallery from "@/components/home/CreationsGallery";
import { getProducts } from "@/lib/product-catalog";

export default async function HomeCatalog() {
  await connection();
  const products = await getProducts();
  const pageSize = 24;

  return (
    <>
      <ClothingRail products={products} />
      <CreationsGallery
        initialProducts={products.slice(0, pageSize)}
        initialPage={1}
        pageSize={pageSize}
        total={products.length}
      />
    </>
  );
}
