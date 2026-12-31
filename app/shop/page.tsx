import { Suspense, cache } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { ProductGridSkeleton } from "@/components/ui/PageSkeleton";
import { getProductPage } from "@/lib/product-catalog";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";
import { isProductSoldOut } from "@/lib/product-inventory";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import type { Metadata } from "next";

type ShopPageProps = {
  searchParams: Promise<{ page?: string }>;
};

const pageSize = 12;
const getShopPage = cache((page: number) => getProductPage({ page, pageSize }));

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  const params = await searchParams;
  const requestedPage = Number(params.page);
  const requestedPageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { page } = await getShopPage(requestedPageNumber);
  const canonical = page > 1 ? `/shop?page=${page}` : "/shop";

  return createPageMetadata({
    title: page > 1 ? `Shop Hoodies & Sweatshirts - Page ${page}` : "Shop Hoodies & Sweatshirts",
    description: "Browse Heritage Studio hoodies, sweatshirts, and printed apparel. Find premium garments ready to personalize.",
    canonical,
  });
}

async function ProductGrid({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const requestedPage = Number(params.page);
  const requestedPageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const result = await getShopPage(requestedPageNumber);
  const page = result.page;
  const pageCount = Math.ceil(result.total / pageSize);

  return (
    <>
      {result.products.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {result.products.map((product) => {
            const price = getProductPrice(product);
            return (
              <Link key={product.id} href={`/products/${product.id}`} className="group overflow-hidden rounded-lg bg-card">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={720}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  quality={65}
                  className="h-72 w-full bg-cloth object-contain p-5 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-4">
                  {isProductSoldOut(product) && <p className="mb-2 text-[10px] font-bold tracking-[1px] text-[#9a5137]">SOLD OUT</p>}
                  <p className="mb-1 text-[10px] font-bold tracking-[2px] text-accent">{product.category}</p>
                  <h2 className="font-serif text-base">{product.name}</h2>
                  <p className="mt-2 text-sm font-semibold">
                    Rs. {price.toLocaleString("en-PK")}
                    {price < product.price && (
                      <>
                        <span className="ml-2 text-xs font-normal text-muted line-through">
                          Rs. {product.price.toLocaleString("en-PK")}
                        </span>
                        <span className="ml-2 text-[10px] font-bold uppercase text-[#9a5137]">
                          Save Rs. {getSaleAmount(product).toLocaleString("en-PK")}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-line p-8 text-sm text-muted">No products are available right now.</p>
      )}

      {pageCount > 1 && (
        <nav className="mt-10 flex items-center justify-between border-t border-line pt-5" aria-label="Product pages">
          {page > 1 ? (
            <Link href={`/shop?page=${page - 1}`} className="text-xs font-semibold tracking-[1px]">
              ← PREVIOUS
            </Link>
          ) : <span />}
          <p className="text-xs text-muted">PAGE {Math.min(page, pageCount)} OF {pageCount}</p>
          {page < pageCount ? (
            <Link href={`/shop?page=${page + 1}`} className="text-xs font-semibold tracking-[1px]">
              NEXT →
            </Link>
          ) : <span />}
        </nav>
      )}
    </>
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <main>
      <Navbar />
      <section className="px-[7%] py-10 md:py-[60px]">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">THE COLLECTION</p>
        <h1 className="mb-8 mt-2 font-serif text-[clamp(36px,5vw,52px)]">Shop apparel</h1>
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}