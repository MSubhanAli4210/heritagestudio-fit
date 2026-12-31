"use client";

import { useState } from "react";
import { addCartItem } from "@/lib/cart";
import type { SizeInventory } from "@/data/products";
import { isProductSoldOut, isSizeAvailable } from "@/lib/product-inventory";

function OptionGroup({
  label,
  options,
  value,
  onChange,
  unavailableOptions = [],
}: {
  label: string;
  options: string[];
  value: string | null;
  onChange: (v: string) => void;
  unavailableOptions?: string[];
}) {
  return (
    <div className="mb-6">
      <p className="mb-2.5 text-sm font-bold tracking-[1px] uppercase">{label}</p>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const selected = value === option;
          const unavailable = unavailableOptions.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              aria-label={unavailable ? `${option}, sold out` : option}
              disabled={unavailable}
              onClick={() => onChange(option)}
              className={`min-h-11 min-w-12 rounded-md border px-4 py-2.5 text-sm font-semibold transition ${
                selected
                  ? "border-foreground bg-foreground text-white"
                  : unavailable
                    ? "cursor-not-allowed border-line text-muted opacity-60"
                    : "border-[#aaa295] hover:border-foreground"
              }`}
            >
              {unavailable ? <span className="relative inline-grid place-items-center">
                <span className="line-through">{option}</span>
                <span aria-hidden="true" className="absolute text-lg leading-none text-red-700">×</span>
              </span> : option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProductOptions({
  sizes,
  colors,
  product,
  sizeInventory,
}: {
  sizes: string[];
  colors: string[];
  product: { id: string; name: string; price: number; image: string };
  sizeInventory?: SizeInventory[] | null;
}) {
  const [size, setSize] = useState<string | null>(
    sizes.find((option) => isSizeAvailable(sizes, sizeInventory, option)) ?? null
  );
  const [color, setColor] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const soldOut = isProductSoldOut({ sizes, sizeInventory });
  const ready = Boolean(size && color && isSizeAvailable(sizes, sizeInventory, size));

  const addToBag = () => {
    if (!ready) return;
    addCartItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size!,
      color: color!,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <OptionGroup
        label="Available sizes"
        options={sizes}
        value={size}
        onChange={setSize}
        unavailableOptions={sizes.filter((option) => !isSizeAvailable(sizes, sizeInventory, option))}
      />
      <OptionGroup
        label="Available colors"
        options={colors}
        value={color}
        onChange={setColor}
      />

      <button
        type="button"
        onClick={addToBag}
        disabled={!ready || soldOut}
        className="inline-flex min-h-12 items-center gap-4 bg-foreground px-7 py-4 text-sm font-bold tracking-[1px] text-white transition hover:-translate-y-0.5 hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-foreground"
      >
        {soldOut ? "Sold out" : added ? "Added ✓" : ready ? "Add to bag" : "Select size & color"}
      </button>
    </>
  );
}