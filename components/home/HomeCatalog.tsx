import { connection } from "next/server";
import ClothingRail from "@/components/showroom/ClothingRail";
import CreationsGallery from "@/components/home/CreationsGallery";
import { getProductPage } from "@/lib/product-catalog";

export default async function HomeCatalog() {
  await connection();
  const page = await getProductPage({ page: 1, pageSize: 24 });
  const showroomProducts = page.products.slice(0, 8);

  return (
    <>
      <ClothingRail products={showroomProducts} />
      <CreationsGallery
        initialProducts={page.products}
        initialPage={page.page}
        pageSize={page.pageSize}
        total={page.total}
      />
    </>
  );
}
