import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ProductOptions from "@/components/products/ProductOptions";
import ProductGallery from "@/components/products/ProductGallery";
import { getProductById } from "@/lib/product-catalog";
import { getProductPrice, getSalePercent } from "@/lib/product-pricing";
import { products as builtInProducts } from "@/data/products";
import type { Metadata } from "next";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return builtInProducts.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductById(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      url: `/products/${product.id}`,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<p className="px-[7%] py-16 text-sm text-muted">Loading product…</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductById(slug);
  if (!product) notFound();
  const currentPrice = getProductPrice(product);
  const views = [
    { label: "Front", src: product.image },
    { label: "Back", src: product.backImage },
  ];
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
  const offerPrice = currentPrice;

  return (
    <section className="grid gap-8 px-[7%] py-[60px] lg:grid-cols-2 lg:items-start lg:gap-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: `${siteUrl}${product.image}`,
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
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
          }),
        }}
      />
      <ProductGallery name={product.name} views={views} />

      <div>
        <p className="text-[10px] font-bold tracking-[3px] text-accent uppercase">
          {product.category}
        </p>
        <h1 className="mb-2 mt-3 font-serif text-[clamp(32px,4vw,48px)] font-normal">
          {product.name}
        </h1>
        <h2 className="mb-2 text-xl font-semibold text-accent">
          Rs. {currentPrice.toLocaleString("en-PK")}
          {currentPrice < product.price && (
            <span className="ml-3 text-base font-normal text-muted line-through">
              Rs. {product.price.toLocaleString("en-PK")}
            </span>
          )}
        </h2>
        {getSalePercent(product) > 0 && (
          <p className="mb-5 text-xs font-bold uppercase tracking-[1px] text-[#9a5137]">
            {getSalePercent(product)}% off
          </p>
        )}
        <p className="mb-8 text-sm leading-[1.7] text-muted">{product.description}</p>

        <ProductOptions
          sizes={product.sizes}
          colors={product.colors}
          product={{
            id: product.id,
            name: product.name,
            price: currentPrice,
            image: product.image,
          }}
        />
      </div>
    </section>
  );
}