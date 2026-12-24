"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cloth">
        <Image
          key={current}
          src={current}
          alt={`${name}, image ${active + 1}`}
          fill
          preload
          sizes="(max-width: 1024px) 86vw, 42vw"
          quality={75}
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {images.map((image, i) => (
            <button
              key={`${image}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`View product image ${i + 1}`}
              className={`w-20 shrink-0 rounded-lg border bg-cloth p-1.5 text-center transition ${
                i === active
                  ? "border-foreground"
                  : "border-transparent hover:border-[#aaa295]"
              }`}
            >
              <Image
                src={image}
                alt=""
                width={160}
                height={160}
                quality={65}
                className="h-16 w-full object-contain"
              />
              <span className="mt-1 block text-[10px] font-semibold tracking-[1px]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}