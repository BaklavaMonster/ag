"use client";

import { useEffect, useEffectEvent, useState } from "react";

interface LightboxProps {
  id: string;
  images: string[];
  index: number;
  alt: string;
  onIndexChange: (index: number) => void;
}

export default function Lightbox({
  id,
  images,
  index,
  alt,
  onIndexChange,
}: LightboxProps) {
  const [open, setOpen] = useState(false);
  const hasMultiple = images.length > 1;
  const prev = () => onIndexChange((index - 1 + images.length) % images.length);
  const next = () => onIndexChange((index + 1) % images.length);

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") prev();
    if (event.key === "ArrowRight") next();
  });

  useEffect(() => {
    if (!open || !hasMultiple) return;

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hasMultiple]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const buttonClass =
    "fixed z-10 cursor-pointer text-white/80 hover:text-white bg-black/40 hover:bg-black/60 w-10 h-10 flex items-center justify-center rounded-full";

  return (
    <div
      id={id}
      popover="auto"
      role="dialog"
      aria-label={alt}
      className="fixed inset-0 m-auto h-fit w-fit overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/90"
      onToggle={(event) => setOpen(event.newState === "open")}
    >
      <button
        type="button"
        aria-label="Close"
        autoFocus
        popoverTarget={id}
        popoverTargetAction="hide"
        className={`${buttonClass} top-4 right-4`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {hasMultiple && (
        <button
          type="button"
          aria-label="Previous image"
          onClick={prev}
          className={`${buttonClass} left-4 top-1/2 -translate-y-1/2`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={images[index]}
        src={images[index]}
        alt={alt}
        loading="lazy"
        className="max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] object-contain"
      />

      {hasMultiple && (
        <button
          type="button"
          aria-label="Next image"
          onClick={next}
          className={`${buttonClass} right-4 top-1/2 -translate-y-1/2`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
