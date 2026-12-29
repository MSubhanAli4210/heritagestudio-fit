"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = images[active] ?? images[0];

  const moveImage = useCallback((direction: -1 | 1) => {
    if (images.length < 2) return;
    setActive((currentIndex) => (currentIndex + direction + images.length) % images.length);
    setZoom(1);
  }, [images.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (viewerOpen && !dialog.open) dialog.showModal();
    if (!viewerOpen && dialog.open) dialog.close();
  }, [viewerOpen]);

  useEffect(() => {
    if (!viewerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveImage(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveImage(1);
      } else if (event.key === "+" || event.key === "=") {
        setZoom((currentZoom) => Math.min(3, currentZoom + 0.25));
      } else if (event.key === "-") {
        setZoom((currentZoom) => Math.max(1, currentZoom - 0.25));
      } else if (event.key === "0") {
        setZoom(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewerOpen, moveImage]);

  const selectImage = (index: number) => {
    setActive(index);
    setZoom(1);
  };

  return (
    <div className={`mx-auto flex w-full ${images.length > 1 ? "max-w-[620px] gap-3" : "max-w-[520px]"}`}>
      {images.length > 1 && (
        <div className="flex w-[72px] shrink-0 flex-col gap-3" role="group" aria-label="Product images">
          {images.map((image, i) => (
            <button
              key={`${image}-${i}`}
              type="button"
              onClick={() => selectImage(i)}
              aria-pressed={i === active}
              aria-label={`View product image ${i + 1}`}
              className={`w-full rounded-lg border bg-cloth p-1.5 text-center transition ${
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
                className="h-14 w-full object-contain"
              />
              <span className="mt-1 block text-[10px] font-semibold tracking-[1px]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setZoom(1);
          setViewerOpen(true);
        }}
        aria-label={`Open image gallery for ${name}`}
        className="group relative aspect-[4/5] min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-xl bg-cloth text-left"
      >
        <Image
          key={current}
          src={current}
          alt={`${name}, image ${active + 1}`}
          fill
          loading="eager"
          sizes="(max-width: 1024px) 86vw, 42vw"
          quality={75}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-2 text-[9px] font-bold tracking-[1px] text-foreground shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" className="size-3.5" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.7" />
            <path d="m15.4 15.4 5 5M10.8 7.8v6m-3-3h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          VIEW GALLERY
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          setViewerOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setViewerOpen(false);
        }}
        className="fixed m-auto h-[92dvh] max-h-[920px] w-[min(96vw,1200px)] max-w-[1200px] overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-black/90"
        aria-label={`${name} image gallery`}
      >
        <div className="flex h-full min-h-0 flex-col rounded-2xl bg-[#191815] p-3 shadow-2xl sm:p-5">
          <header className="mb-3 flex shrink-0 items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-serif text-base sm:text-lg">{name}</p>
              <p className="mt-1 text-[9px] font-semibold tracking-[1.5px] text-white/55" aria-live="polite">
                IMAGE {String(active + 1).padStart(2, "0")} OF {String(images.length).padStart(2, "0")}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setZoom((currentZoom) => Math.max(1, currentZoom - 0.25))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="grid size-9 place-items-center rounded-full bg-white/10 text-lg transition hover:bg-white/20 disabled:opacity-40"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="min-w-12 rounded-full px-1 py-2 text-[10px] font-semibold tabular-nums text-white/75 transition hover:bg-white/10"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((currentZoom) => Math.min(3, currentZoom + 0.25))}
                disabled={zoom >= 3}
                aria-label="Zoom in"
                className="grid size-9 place-items-center rounded-full bg-white/10 text-lg transition hover:bg-white/20 disabled:opacity-40"
              >
                +
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => setViewerOpen(false)}
                aria-label="Close image gallery"
                className="ml-1 grid size-9 place-items-center rounded-full bg-white/10 text-xl transition hover:bg-white/20"
              >
                ×
              </button>
            </div>
          </header>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-cloth">
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => moveImage(-1)}
                aria-label="Previous image"
                className="absolute left-2 z-10 grid size-10 place-items-center rounded-full bg-black/55 text-2xl text-white shadow-lg transition hover:bg-black/75 sm:left-4"
              >
                <span aria-hidden="true">‹</span>
              </button>
            )}
            <div className="relative h-full w-full overflow-hidden">
              <Image
                key={`viewer-${current}`}
                src={current}
                alt={`${name}, image ${active + 1}, enlarged view`}
                fill
                sizes="(max-width: 768px) 96vw, 1200px"
                quality={75}
                className="object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              />
            </div>
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => moveImage(1)}
                aria-label="Next image"
                className="absolute right-2 z-10 grid size-10 place-items-center rounded-full bg-black/55 text-2xl text-white shadow-lg transition hover:bg-black/75 sm:right-4"
              >
                <span aria-hidden="true">›</span>
              </button>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex shrink-0 justify-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Select gallery image">
              {images.map((image, index) => (
                <button
                  key={`viewer-thumb-${image}-${index}`}
                  type="button"
                  onClick={() => selectImage(index)}
                  aria-pressed={index === active}
                  aria-label={`View product image ${index + 1}`}
                  className={`size-[58px] shrink-0 overflow-hidden rounded-md border bg-cloth p-1 transition sm:size-[68px] ${
                    index === active ? "border-white" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    width={100}
                    height={100}
                    quality={65}
                    className="size-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}