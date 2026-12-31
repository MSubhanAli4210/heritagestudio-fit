"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import type { Product } from "@/data/products";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";
import { isProductSoldOut } from "@/lib/product-inventory";

type CategoryFilter = "ALL" | "HOODIES" | "SWEATSHIRTS";

const filters: CategoryFilter[] = ["ALL", "HOODIES", "SWEATSHIRTS"];

function normalizedCategory(category: string) {
  return category.trim().toUpperCase().replace(/S$/, "");
}

export default function ClothingRail({ products }: { products: Product[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState<CategoryFilter>("ALL");
  const [revealedProductId, setRevealedProductId] = useState<string | null>(null);
  const [flippedProductId, setFlippedProductId] = useState<string | null>(null);

  const visibleProducts = products.filter((product) =>
    filter === "ALL" || normalizedCategory(product.category) === filter.slice(0, -1)
  );

  const scroll = (direction: "left" | "right") => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const target = Math.max(
      0,
      Math.min(maxScroll, rail.scrollLeft + (direction === "left" ? -1 : 1) * rail.clientWidth * 0.72)
    );
    rail.scrollTo({ left: target, behavior: "smooth" });
  };

  const selectFilter = (option: CategoryFilter) => {
    setFilter(option);
    railRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: rail.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const currentDrag = drag.current;
    const rail = railRef.current;
    if (!currentDrag.active || !rail) return;
    const distance = event.clientX - currentDrag.startX;
    if (!currentDrag.moved && Math.abs(distance) > 5) {
      currentDrag.moved = true;
      setDragging(true);
    }
    if (currentDrag.moved) rail.scrollLeft = currentDrag.startScroll - distance;
  };

  const endDrag = () => {
    setDragging(false);
    drag.current.active = false;
    window.setTimeout(() => {
      drag.current.moved = false;
    }, 0);
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <section className="studio-showroom" aria-labelledby="collection-title">
      <div className="studio-showroom__inner">
        <div className="studio-showroom__heading">
          <div>
            <p className="studio-showroom__eyebrow">HERITAGE STUDIO <span>—</span> THE EDIT</p>
            <h2 id="collection-title">THE COLLECTION</h2>
            <p className="studio-showroom__tagline">Designed to be different.</p>
            <p className="studio-showroom__description">
              Explore our collection of premium essentials. Choose your piece and make it yours.
            </p>
          </div>
          <div className="studio-showroom__navigation" aria-label="Collection navigation">
            <button type="button" onClick={() => scroll("left")} aria-label="Scroll collection left">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => scroll("right")} aria-label="Scroll collection right">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="studio-showroom__toolbar">
          <div className="studio-showroom__filters" role="group" aria-label="Filter collection">
            {filters.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => selectFilter(option)}
                aria-pressed={filter === option}
                className={filter === option ? "is-active" : ""}
              >
                {option}
              </button>
            ))}
          </div>
          <p aria-live="polite">
            <span>{visibleProducts.length.toString().padStart(2, "0")}</span> PIECES
          </p>
        </div>
      </div>

      <div className="studio-showroom__rail">
        <div
          ref={railRef}
          className={`studio-showroom__track${dragging ? " is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
        >
          <div className="studio-showroom__rail-items">
            <div className="studio-showroom__railbar" aria-hidden="true" />
            {visibleProducts.map((product) => {
              const price = getProductPrice(product);
              const showBack = revealedProductId === product.id || flippedProductId === product.id;
              return (
                <article className="studio-showroom__piece" key={product.id}>
                  <Link
                    href={`/products/${encodeURIComponent(product.id)}`}
                    prefetch={false}
                    className="studio-showroom__garment"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setRevealedProductId(product.id);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") setRevealedProductId(null);
                    }}
                    onFocus={() => setRevealedProductId(product.id)}
                    onBlur={() => setRevealedProductId(null)}
                    aria-label={`View ${product.name}`}
                  >
                    <span className="studio-showroom__display">
                      <svg className="studio-showroom__hanger" viewBox="0 0 160 116" aria-hidden="true">
                        <path d="M80 27c0-15 19-17 19-5 0 8-11 10-19 18L13 88c43-9 91-9 134 0L80 40" />
                        <path className="studio-showroom__hanger-highlight" d="M81 25c0-6 7-8 11-4M78 42 35 73M82 42 125 73" />
                      </svg>
                      <span className="studio-showroom__art">
                        <span className="studio-showroom__spotlight" />
                        <Image
                          src={product.hangerImage ?? product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 76vw, (max-width: 1024px) 38vw, 25vw"
                          quality={65}
                          loading="lazy"
                          draggable={false}
                          className="studio-showroom__image studio-showroom__image--front"
                        />
                        {showBack && (product.hangerBackImage ?? product.backImage) && (
                          <Image
                            src={product.hangerBackImage ?? product.backImage}
                            alt={`${product.name}, back view`}
                            fill
                            sizes="(max-width: 640px) 76vw, (max-width: 1024px) 38vw, 25vw"
                            quality={65}
                            loading="lazy"
                            draggable={false}
                            className="studio-showroom__image studio-showroom__image--back is-visible"
                          />
                        )}
                      </span>
                    </span>
                    <span className="studio-showroom__piece-caption">
                      <span>{product.name}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </Link>
                  <button
                    type="button"
                    className="studio-showroom__view-toggle"
                    aria-label={`${flippedProductId === product.id ? "Show front" : "Show back"} of ${product.name}`}
                    aria-pressed={flippedProductId === product.id}
                    onClick={() => setFlippedProductId((current) =>
                      current === product.id ? null : product.id
                    )}
                  >
                    {flippedProductId === product.id ? "FRONT" : "BACK"}
                  </button>
                  <div className="studio-showroom__piece-meta">
                    <span>
                      {product.category}
                      {isProductSoldOut(product) && <span className="ml-2 font-bold text-[#d29272]">SOLD OUT</span>}
                    </span>
                    <span>
                      Rs. {price.toLocaleString("en-PK")}
                      {getSaleAmount(product) > 0 && (
                        <span className="studio-showroom__sale"> SAVE RS. {getSaleAmount(product).toLocaleString("en-PK")}</span>
                      )}
                    </span>
                  </div>
                </article>
              );
            })}
            {visibleProducts.length === 0 && (
              <p className="studio-showroom__empty">No pieces in this edit just yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="studio-showroom__inner">
        <p className="studio-showroom__hint">DRAG OR SWIPE TO EXPLORE <span>·</span> SELECT A PIECE FOR DETAILS</p>
      </div>

    </section>
  );
}
