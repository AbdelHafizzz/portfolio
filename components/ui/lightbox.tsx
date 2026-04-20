"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./icon";

type LightboxProps = {
  images: string[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
  alt: (index: number) => string;
  labels: { previous: string; next: string; close: string };
};

export function Lightbox({
  images,
  index,
  onClose,
  onChange,
  alt,
  labels,
}: LightboxProps) {
  const isOpen = index !== null;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const goPrev = useCallback(() => {
    if (index === null || index <= 0) return;
    onChange(index - 1);
  }, [index, onChange]);

  const goNext = useCallback(() => {
    if (index === null || index >= images.length - 1) return;
    onChange(index + 1);
  }, [index, images.length, onChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || index === null || !mounted) return null;

  const src = images[index];
  const atStart = index === 0;
  const atEnd = index === images.length - 1;

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt(index)}
      className="fixed inset-0 z-9999 flex items-center justify-center bg-black/95 p-2 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label={labels.close}
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition duration-300 hover:scale-110 hover:bg-white/10"
      >
        <Icon name="close" className="h-5 w-5" />
      </button>

      <span
        aria-hidden="true"
        className="absolute left-1/2 top-6 -translate-x-1/2 select-none text-xs font-medium tracking-wider tabular-nums text-white/70"
      >
        {index + 1} / {images.length}
      </span>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          goPrev();
        }}
        disabled={atStart}
        aria-label={labels.previous}
        className="absolute left-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition duration-300 hover:scale-110 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30 sm:h-14 sm:w-14"
      >
        <Icon name="arrow-left" className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          goNext();
        }}
        disabled={atEnd}
        aria-label={labels.next}
        className="absolute right-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition duration-300 hover:scale-110 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30 sm:h-14 sm:w-14"
      >
        <Icon name="arrow-right" className="h-5 w-5" />
      </button>

      <div
        onClick={(event) => event.stopPropagation()}
        className="relative h-[96vh] w-[96vw]"
      >
        <Image
          key={src}
          src={src}
          alt={alt(index)}
          fill
          sizes="96vw"
          className="object-contain"
          priority
        />
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
