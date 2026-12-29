import type { MetadataRoute } from "next";
import { products as builtInProducts } from "@/data/products";
import { getProducts } from "@/lib/product-catalog";
import { blogArticles } from "@/lib/blog";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.BETTER_AUTH_URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products = builtInProducts;
  try {
    products = await getProducts();
  } catch {
    // Keep the built-in catalog discoverable if the database is unavailable.
  }

  const publicPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/shop`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/customize`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/shipping-and-delivery`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/exchange-and-returns`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/products/${product.id}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  const shopPages: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, Math.ceil(products.length / 12) - 1) },
    (_, index) => ({
      url: `${siteUrl}/shop?page=${index + 2}`,
      changeFrequency: "daily",
      priority: 0.7,
    }),
  );

  const blogPages: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...publicPages, ...shopPages, ...productPages, ...blogPages];
}
