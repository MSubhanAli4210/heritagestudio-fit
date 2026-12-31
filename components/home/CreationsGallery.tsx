"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";
import { isProductSoldOut } from "@/lib/product-inventory";

type ProductPageResponse = {
  products: Product[];
  page: number;
  pageSize: number;
  total: number;
};

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const product = value as Record<string, unknown>;
  return typeof product.id === "string" &&
    typeof product.name === "string" &&
    typeof product.price === "number" &&
    (product.salePrice === undefined || product.salePrice === null || typeof product.salePrice === "number") &&
    typeof product.category === "string" &&
    typeof product.image === "string" &&
    typeof product.backImage === "string" &&
    (product.galleryImages === undefined ||
      (Array.isArray(product.galleryImages) &&
        product.galleryImages.length >= 2 &&
        product.galleryImages.length <= 10 &&
        product.galleryImages.every((image) => typeof image === "string"))) &&
    typeof product.description === "string" &&
    (product.details === undefined ||
      (Array.isArray(product.details) && product.details.every((detail) => typeof detail === "string"))) &&
    Array.isArray(product.colors) &&
    product.colors.every((color) => typeof color === "string") &&
    Array.isArray(product.sizes) &&
    product.sizes.every((size) => typeof size === "string") &&
    (product.sizeInventory === undefined ||
      product.sizeInventory === null ||
      (Array.isArray(product.sizeInventory) &&
        product.sizeInventory.every((entry) =>
          typeof entry === "object" &&
          entry !== null &&
          typeof entry.size === "string" &&
          Number.isInteger(entry.quantity) &&
          entry.quantity >= 0
        )));
}

function isProductPageResponse(value: unknown): value is ProductPageResponse {
  if (typeof value !== "object" || value === null) return false;
  const response = value as Record<string, unknown>;
  return Array.isArray(response.products) &&
    response.products.every(isProduct) &&
    Number.isSafeInteger(response.page) &&
    Number.isSafeInteger(response.pageSize) &&
    Number.isSafeInteger(response.total);
}

function getResponseError(value: unknown, fallback: string) {
  if (typeof value === "object" && value !== null && "error" in value && typeof value.error === "string") {
    return value.error;
  }
  return fallback;
}

function isCustomizable(product: Product) {
  const category = product.category.trim().toUpperCase().replace(/S$/, "");
  return category === "HOODIE" || category === "SWEATSHIRT";
}

export default function CreationsGallery({
  initialProducts,
  initialPage,
  pageSize,
  total: initialTotal,
}: {
  initialProducts: Product[];
  initialPage: number;
  pageSize: number;
  total: number;
}) {
  const [products, setProducts] = useState(initialProducts);
  const [page, setPage] = useState(initialPage);
  const [total, setTotal] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const hasMore = page < Math.ceil(total / pageSize);

  const loadMore = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page + 1),
        pageSize: String(pageSize),
        order: "hanger",
      });
      const response = await fetch(`/api/products?${params}`, { cache: "no-store" });
      const payload: unknown = await response.json();
      if (!response.ok) throw new Error(getResponseError(payload, "More products could not be loaded."));
      if (!isProductPageResponse(payload)) {
        throw new Error("The product catalog returned an invalid response.");
      }

      setProducts((current) => {
        const existingIds = new Set(current.map((product) => product.id));
        return [
          ...current,
          ...payload.products.filter((product) => !existingIds.has(product.id)),
        ];
      });
      setPage(payload.page);
      setTotal(payload.total);
    } catch (loadError: unknown) {
      setError(loadError instanceof Error ? loadError.message : "More products could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="our-creations" className="studio-showroom studio-creations" aria-labelledby="creations-title">
      <div className="studio-showroom__inner">
        <div className="studio-creations__heading">
          <div>
            <p className="studio-showroom__eyebrow">MADE BY CREATIVITY</p>
            <h2 id="creations-title">Our Creations</h2>
            <p className="studio-showroom__description">
              Real designs. Endless possibilities.
            </p>
          </div>
          <p className="studio-creations__count" aria-live="polite">
            SHOWING <span>{products.length.toString().padStart(2, "0")}</span> OF{" "}
            <span>{total.toString().padStart(2, "0")}</span> PIECES
          </p>
        </div>

        {products.length > 0 ? (
          <div className="studio-creations__grid">
            {products.map((product) => {
              const price = getProductPrice(product);
              return (
                <article className="studio-creations__item" key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    className="studio-creations__image-link"
                    aria-label={`View ${product.name}`}
                  >
                    <span className="studio-creations__image-frame">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 360px) 88vw, (max-width: 760px) 44vw, (max-width: 1100px) 29vw, 21vw"
                        quality={65}
                        loading="lazy"
                        className="studio-creations__image"
                      />
                    </span>
                    <span className="studio-creations__view">
                      VIEW PRODUCT <span aria-hidden="true">↗</span>
                    </span>
                  </Link>

                  <div className="studio-creations__details">
                    <div>
                      <p className="studio-creations__category">
                        {product.category}
                        {isProductSoldOut(product) && <span className="ml-2 text-[#d29272]">SOLD OUT</span>}
                      </p>
                      <h3>
                        <Link href={`/products/${product.id}`}>{product.name}</Link>
                      </h3>
                    </div>
                    <p className="studio-creations__price">
                      Rs. {price.toLocaleString("en-PK")}
                      {price < product.price && (
                        <>
                          <span className="studio-creations__original-price">
                            Rs. {product.price.toLocaleString("en-PK")}
                          </span>
                          <span className="studio-creations__sale">SAVE RS. {getSaleAmount(product).toLocaleString("en-PK")}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="studio-creations__actions">
                    <Link href={`/products/${product.id}`}>VIEW PRODUCT <span aria-hidden="true">↗</span></Link>
                    {isCustomizable(product) && (
                      <Link href={`/customize?product=${encodeURIComponent(product.id)}`}>
                        CUSTOMIZE <span aria-hidden="true">↗</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="studio-creations__empty">No products are available right now.</p>
        )}

        {error && <p className="studio-creations__error" role="alert">{error}</p>}
        {hasMore && (
          <button
            type="button"
            className="studio-creations__load-more"
            onClick={() => void loadMore()}
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "LOADING PRODUCTS…" : error ? "RETRY LOADING PRODUCTS" : "LOAD MORE PRODUCTS"}
          </button>
        )}
      </div>
    </section>
  );
}
