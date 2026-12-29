"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/data/products";
import { addCartItem } from "@/lib/cart";
import { getProductPrice, getSaleAmount } from "@/lib/product-pricing";

function isCustomizable(product: Product) {
  const category = product.category.trim().toUpperCase().replace(/S$/, "");
  return category === "HOODIE" || category === "SWEATSHIRT";
}

export default function ProductDetailDialog({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [added, setAdded] = useState(false);
  const price = getProductPrice(product);
  const canAddToBag = product.sizes.includes(selectedSize) && product.colors.includes(selectedColor);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  const addToBag = () => {
    if (!canAddToBag) return;
    addCartItem({
      productId: product.id,
      name: product.name,
      price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
    });
    setAdded(true);
  };

  return (
    <div
      className="studio-product-dialog"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="studio-product-dialog__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-product-title"
      >
        <button
          type="button"
          className="studio-product-dialog__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          ×
        </button>
        <div className="studio-product-dialog__image">
          <span className="studio-product-dialog__glow" />
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 760px) 90vw, 50vw"
            quality={75}
            className="studio-product-dialog__garment"
          />
        </div>
        <div className="studio-product-dialog__details">
          <p className="studio-product-dialog__eyebrow">{product.category}</p>
          <h3 id="studio-product-title">{product.name}</h3>
          <p className="studio-product-dialog__price">
            Rs. {price.toLocaleString("en-PK")}
            {getSaleAmount(product) > 0 && (
              <span>Save Rs. {getSaleAmount(product).toLocaleString("en-PK")}</span>
            )}
          </p>
          <p className="studio-product-dialog__description">{product.description}</p>

          <div className="studio-product-dialog__options">
            <div>
              <p>SIZE <span>{selectedSize && `— ${selectedSize}`}</span></p>
              <div className="studio-product-dialog__choices">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p>COLOR <span>{selectedColor && `— ${selectedColor}`}</span></p>
              <div className="studio-product-dialog__choices studio-product-dialog__choices--colors">
                {product.colors.map((color) => (
                  <button
                    type="button"
                    key={color}
                    aria-pressed={selectedColor === color}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="studio-product-dialog__bag"
            disabled={!canAddToBag}
            onClick={addToBag}
          >
            {added ? "ADDED TO BAG ✓" : "ADD TO BAG"}
          </button>
          {isCustomizable(product) ? (
            <Link
              href={`/customize?product=${encodeURIComponent(product.id)}`}
              className="studio-product-dialog__customize"
            >
              CUSTOMIZE THIS <span aria-hidden="true">↗</span>
            </Link>
          ) : (
            <Link href={`/products/${product.id}`} className="studio-product-dialog__customize">
              VIEW PRODUCT DETAILS <span aria-hidden="true">↗</span>
            </Link>
          )}
          <Link href={`/products/${product.id}`} className="studio-product-dialog__text-link">
            More product information
          </Link>
        </div>
      </section>
    </div>
  );
}
