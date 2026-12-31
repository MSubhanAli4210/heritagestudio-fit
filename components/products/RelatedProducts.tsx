import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";
import { isProductSoldOut } from "@/lib/product-inventory";

export default function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="px-[7%] pb-16 md:pb-24" aria-labelledby="related-products-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-10 md:pt-14">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">MORE TO EXPLORE</p>
        <h2 id="related-products-title" className="mb-7 mt-2 font-serif text-3xl font-bold md:mb-9 md:text-4xl">
          You may also like
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => {
            const price = getProductPrice(product);
            return (
              <Link
                key={product.id}
                href={`/products/${encodeURIComponent(product.id)}`}
                prefetch={false}
                className="group min-w-0"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cloth">
                  <Image
                    src={product.hangerImage ?? product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 22vw"
                    quality={65}
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                  />
                  {isProductSoldOut(product) && (
                    <span className="absolute left-3 top-3 rounded-full bg-foreground px-2.5 py-1 text-[9px] font-bold tracking-[1px] text-white">
                      SOLD OUT
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <h3 className="min-w-0 text-sm font-semibold leading-5 group-hover:text-accent">
                    {product.name}
                  </h3>
                  <span className="shrink-0 text-xs font-semibold">
                    Rs. {price.toLocaleString("en-PK")}
                  </span>
                </div>
                {getSaleAmount(product) > 0 && (
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[1px] text-[#9a5137]">
                    Save Rs. {getSaleAmount(product).toLocaleString("en-PK")}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
