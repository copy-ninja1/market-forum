import { useCallback, useEffect, useRef, useState } from "react";
import type { ListingImageGalleryProps } from "@/features/listings/types/listing.interfaces";

function ChevronIcon({ direction }: { readonly direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 20 20">
      <path
        d={direction === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ListingImageGallery({ images, title }: ListingImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const safeIndex = images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;
  const activeImage = images[safeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (images.length === 0) {
        return;
      }
      setActiveIndex((nextIndex + images.length) % images.length);
    },
    [images.length],
  );

  useEffect(() => {
    if (!isZoomed) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsZoomed(false);
      } else if (event.key === "ArrowLeft") {
        goTo(safeIndex - 1);
      } else if (event.key === "ArrowRight") {
        goTo(safeIndex + 1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isZoomed, safeIndex, goTo]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/5] items-end rounded-3xl bg-[radial-gradient(circle_at_30%_20%,oklch(0.94_0.02_88),oklch(0.86_0.02_88))] p-6">
        <p className="font-display text-4xl text-campus-ink/60">No photos yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-3xl bg-campus-mist">
        <button
          aria-label={`Enlarge photo ${safeIndex + 1} of ${title}`}
          className="block w-full cursor-zoom-in"
          type="button"
          onClick={() => setIsZoomed(true)}
        >
          <span className="block aspect-[4/5] sm:aspect-[5/4]">
            <img
              alt={activeImage?.altText ?? title}
              className="size-full object-cover"
              decoding="async"
              height={720}
              src={activeImage?.url}
              width={900}
            />
          </span>
        </button>

        {hasMultiple ? (
          <>
            <button
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-campus-paper/90 text-campus-ink shadow-md transition hover:bg-white"
              type="button"
              onClick={() => goTo(safeIndex - 1)}
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              aria-label="Next photo"
              className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-campus-paper/90 text-campus-ink shadow-md transition hover:bg-white"
              type="button"
              onClick={() => goTo(safeIndex + 1)}
            >
              <ChevronIcon direction="right" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded-full bg-campus-ink/80 px-3 py-1 text-xs font-semibold tabular-nums text-campus-paper"
            >
              {safeIndex + 1} / {images.length}
            </p>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <li key={image.storagePath}>
              <button
                aria-current={index === safeIndex ? "true" : undefined}
                aria-label={`Show photo ${index + 1} of ${title}`}
                className={`size-20 shrink-0 overflow-hidden rounded-2xl border-2 ${
                  index === safeIndex
                    ? "border-campus-ink"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
                type="button"
                onClick={() => setActiveIndex(index)}
              >
                <img
                  alt=""
                  className="size-full object-cover"
                  decoding="async"
                  height={80}
                  loading="lazy"
                  src={image.url}
                  width={80}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {isZoomed ? (
        <div
          aria-label={`Photo ${safeIndex + 1} of ${title}`}
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-campus-ink/95 p-4"
          role="dialog"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsZoomed(false);
            }
          }}
        >
          <div className="relative flex max-h-full w-full max-w-5xl items-center justify-center">
            <img
              alt={activeImage?.altText ?? title}
              className="max-h-[82vh] max-w-full rounded-2xl object-contain"
              src={activeImage?.url}
            />
            {hasMultiple ? (
              <>
                <button
                  aria-label="Previous photo"
                  className="absolute left-2 inline-flex size-12 items-center justify-center rounded-full bg-campus-paper/90 text-campus-ink shadow-md hover:bg-white"
                  type="button"
                  onClick={() => goTo(safeIndex - 1)}
                >
                  <ChevronIcon direction="left" />
                </button>
                <button
                  aria-label="Next photo"
                  className="absolute right-2 inline-flex size-12 items-center justify-center rounded-full bg-campus-paper/90 text-campus-ink shadow-md hover:bg-white"
                  type="button"
                  onClick={() => goTo(safeIndex + 1)}
                >
                  <ChevronIcon direction="right" />
                </button>
              </>
            ) : null}
          </div>
          <div className="mt-4 flex w-full max-w-5xl items-center justify-between text-sm text-campus-paper">
            <span className="tabular-nums">
              {safeIndex + 1} / {images.length}
            </span>
            <button
              ref={closeButtonRef}
              className="inline-flex min-h-11 items-center rounded-full bg-white/15 px-5 font-semibold text-white transition hover:bg-white/25"
              type="button"
              onClick={() => setIsZoomed(false)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
