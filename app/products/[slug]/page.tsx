import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import ProductOptions from "@/components/products/ProductOptions";
import ProductGallery from "@/components/products/ProductGallery";
import RelatedProducts from "@/components/products/RelatedProducts";
import ProductInformationAccordion from "@/components/products/ProductInformationAccordion";
import { getProductById, getProducts } from "@/lib/product-catalog";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";
import { isProductSoldOut } from "@/lib/product-inventory";
import { products as builtInProducts, type Product } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import { connection } from "next/server";
import type { Metadata } from "next";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function isCustomizable(category: string) {
  const normalized = category.trim().toUpperCase().replace(/S$/, "");
  return normalized === "HOODIE" || normalized === "SWEATSHIRT";
}

function getRelatedProducts(currentProductId: string, category: string, products: Product[]) {
  const normalizedCategory = category.trim().toLowerCase().replace(/s$/, "");

  return products
    .filter((product) => product.id !== currentProductId)
    .sort((left, right) => {
      const leftMatches = left.category.trim().toLowerCase().replace(/s$/, "") === normalizedCategory;
      const rightMatches = right.category.trim().toLowerCase().replace(/s$/, "") === normalizedCategory;
      return Number(rightMatches) - Number(leftMatches);
    })
    .slice(0, 4);
}

export function generateStaticParams() {
  return builtInProducts.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const product = await getProductById(slug);
  if (!product) return {};
  const galleryImages = product.galleryImages?.length
    ? product.galleryImages
    : [...new Set([product.image, product.backImage])];

  return createPageMetadata({
    title: product.name,
    description: product.description,
    canonical: `/products/${product.id}`,
    images: galleryImages,
  });
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <main>
      <Navbar />
      <ProductDetails params={params} />
    </main>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const product = await getProductById(slug);
  if (!product) notFound();
  const relatedProducts = getRelatedProducts(product.id, product.category, await getProducts());
  const currentPrice = getProductPrice(product);
  const galleryImages = product.galleryImages?.length
    ? product.galleryImages
    : [...new Set([product.image, product.backImage])];
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
  const offerPrice = currentPrice;
  const soldOut = isProductSoldOut(product);
  const absoluteGalleryImages = galleryImages.map((image) => new URL(image, siteUrl).toString());

  return (
    <>
      <section className="grid gap-8 px-[7%] py-[60px] lg:grid-cols-2 lg:items-start lg:gap-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: absoluteGalleryImages,
            category: product.category,
            brand: {
              "@type": "Brand",
              name: "Heritage Studio",
            },
            offers: {
              "@type": "Offer",
              url: `${siteUrl}/products/${product.id}`,
              priceCurrency: "PKR",
              price: offerPrice,
              availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
          }),
        }}
      />
      <ProductGallery name={product.name} images={galleryImages} />

      <div>
        <p className="text-xs font-bold tracking-[3px] text-accent uppercase">
          {product.category}
        </p>
        <h1 className="mb-3 mt-3 font-serif text-[clamp(34px,4.2vw,52px)] font-bold leading-tight">
          {product.name}
        </h1>
        <p className="mb-2 text-[clamp(30px,3vw,40px)] font-bold leading-tight text-accent">
          Rs. {currentPrice.toLocaleString("en-PK")}
          {currentPrice < product.price && (
            <span className="ml-3 text-base font-semibold text-muted line-through">
              Rs. {product.price.toLocaleString("en-PK")}
            </span>
          )}
        </p>
        {getSaleAmount(product) > 0 && (
          <p className="mb-5 text-sm font-bold uppercase tracking-[1px] text-[#9a5137]">
            Save Rs. {getSaleAmount(product).toLocaleString("en-PK")}
          </p>
        )}
        <p className="mb-7 text-base font-medium leading-[1.8] text-foreground/80">
          {product.description}
        </p>

        {soldOut && <p role="status" className="mb-5 font-bold tracking-[1px] text-[#9a5137]">SOLD OUT</p>}
        {isCustomizable(product.category) && !soldOut && (
          <Link
            href={`/customize?product=${encodeURIComponent(product.id)}`}
            className="mb-6 inline-flex min-h-12 items-center bg-foreground px-7 py-4 text-sm font-bold tracking-[1px] text-white transition hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            CUSTOMIZE THIS <span className="ml-3" aria-hidden="true">↗</span>
          </Link>
        )}

        <ProductOptions
          sizes={product.sizes}
          colors={product.colors}
          sizeInventory={product.sizeInventory}
          product={{
            id: product.id,
            name: product.name,
            price: currentPrice,
            image: product.image,
          }}
        />
        <ProductInformationAccordion product={product} />
      </div>
      </section>

      <RelatedProducts products={relatedProducts} />
    </>
  );
}