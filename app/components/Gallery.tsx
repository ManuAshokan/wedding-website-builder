"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { content, shared } from "../content";
import { useLanguage } from "./LanguageProvider";

export default function Gallery({ monochrome = false }: { monochrome?: boolean }) {
  const { lang } = useLanguage();
  const alts = content[lang].gallery.alts;
  const images = shared.gallery.map((src, index) => ({
    src,
    alt: alts[index] ?? "",
  }));

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % images.length,
    );
  }, [images.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? current
        : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, showNext, showPrevious]);

  const activeImage = activeIndex === null ? null : images[activeIndex];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={image.alt}
            className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-sand"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                monochrome ? "grayscale" : ""
              }`}
            />
            <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
          </button>
        ))}
      </div>

      {activeImage && activeIndex !== null
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/95 p-4 sm:p-8"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="absolute inset-0 cursor-zoom-out"
              />

              <div className="pointer-events-none relative z-10 flex h-full max-h-[86vh] w-full max-w-5xl items-center justify-center">
                <div className="relative h-full w-full">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="90vw"
                    className={`pointer-events-auto object-contain ${
                      monochrome ? "grayscale" : ""
                    }`}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/40 text-3xl leading-none text-cream/80 backdrop-blur-sm transition hover:border-gold-light hover:text-gold-light sm:left-6 sm:h-12 sm:w-12"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/40 text-3xl leading-none text-cream/80 backdrop-blur-sm transition hover:border-gold-light hover:text-gold-light sm:right-6 sm:h-12 sm:w-12"
              >
                ›
              </button>

              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 text-sm text-cream/80 transition hover:border-gold-light hover:text-gold-light"
              >
                ✕
              </button>

              <p className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.35em] text-cream/60">
                {activeIndex + 1} / {images.length}
              </p>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
