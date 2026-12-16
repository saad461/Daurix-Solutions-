"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Layers, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageCarouselProps {
  images: string[];
  title: string;
  interval?: number;
  darkSurface?: boolean;
  href?: string;
  enableLightbox?: boolean;
  priority?: boolean;
}

export const ImageCarousel = ({
  images,
  title,
  interval = 6000,
  darkSurface = false,
  href,
  enableLightbox = true,
  priority = false,
}: ImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

  useEffect(() => {
    if (!images || images.length <= 1 || isPaused || lightboxOpen) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images, interval, isPaused, lightboxOpen]);

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!images || images.length <= 1) return;
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!images || images.length <= 1) return;
      setCurrentIndex((prev) => (prev + 1) % images.length);
    },
    [images]
  );

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    didSwipeRef.current = false;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || !images || images.length <= 1 || e.changedTouches.length === 0) {
        return;
      }

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        didSwipeRef.current = true;
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
        window.setTimeout(() => {
          didSwipeRef.current = false;
        }, 300);
      }
    },
    [images, handleNext, handlePrev]
  );

  const handleClickCapture = useCallback((e: React.MouseEvent) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didSwipeRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, handlePrev, handleNext]);

  const currentSrc = images?.[currentIndex];
  const hasFailed = !currentSrc || failedUrls[currentSrc];

  const imageContent = hasFailed ? (
    <div
      className={cn(
        "w-full h-full flex flex-col items-center justify-center p-6 text-center",
        darkSurface
          ? "bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white/80"
          : "bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] text-[#475569]"
      )}
    >
      <Layers size={28} className="mb-3 opacity-60" />
      <span className="font-display font-semibold text-base">{title}</span>
      <span className="text-xs opacity-65 mt-1 font-mono tabular-nums">
        Screen 0{currentIndex + 1}
      </span>
    </div>
  ) : (
    <img
      src={currentSrc}
      alt={`${title} — screen ${currentIndex + 1}`}
      referrerPolicy="no-referrer"
      loading={priority && currentIndex === 0 ? "eager" : "lazy"}
      decoding="async"
      onError={() =>
        setFailedUrls((prev) => ({ ...prev, [currentSrc]: true }))
      }
      className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/carousel:scale-[1.03] select-none"
      draggable={false}
    />
  );

  return (
    <>
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClickCapture={handleClickCapture}
        className={cn(
          "relative w-full h-full overflow-hidden group/carousel touch-pan-y",
          darkSurface ? "bg-[#1E293B]" : "bg-[#F1F5F9]"
        )}
      >
        {href ? (
          <Link
            href={href}
            aria-label={`View case study for ${title}`}
            className="block w-full h-full"
          >
            {imageContent}
          </Link>
        ) : enableLightbox && !hasFailed ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom screenshot ${currentIndex + 1} for ${title}`}
            className="block w-full h-full cursor-zoom-in text-left"
          >
            {imageContent}
          </button>
        ) : (
          imageContent
        )}

        {enableLightbox && !hasFailed && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label={`Open full-screen preview for ${title}`}
            className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0F172A]/80 text-white border border-white/20 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-[#0F172A] cursor-pointer"
          >
            <Maximize2 size={14} />
          </button>
        )}

        {images && images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous image for ${title}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#0F172A]/80 text-white border border-white/20 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-[#0F172A] cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next image for ${title}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#0F172A]/80 text-white border border-white/20 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-[#0F172A] cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>

            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center px-1.5 rounded-md bg-[#0F172A]/70 backdrop-blur-[2px] border border-white/15 pointer-events-auto">
                {images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setCurrentIndex(index);
                    }}
                    aria-label={`View image ${index + 1} of ${images.length}`}
                    aria-current={index === currentIndex ? "true" : undefined}
                    className="py-2.5 px-1 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-sm transition-all",
                        index === currentIndex
                          ? "w-5 bg-white"
                          : "w-2 bg-white/55 hover:bg-white/85"
                      )}
                    />
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-mono tabular-nums px-2 py-1 rounded-md bg-[#0F172A]/80 text-white/95 border border-white/15">
                {currentIndex + 1}/{images.length}
              </span>
            </div>
          </>
        )}
      </div>

      {lightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot viewer`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] bg-[#0F172A]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#1E293B] border border-[#334155] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-4 sm:px-5 py-3.5 border-b border-[#334155] flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-display font-semibold text-sm truncate">
                    {title}
                  </span>
                  {images.length > 1 && (
                    <span className="font-mono tabular-nums text-xs text-[#CBD5E1] shrink-0">
                      {currentIndex + 1} / {images.length}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full-screen preview"
                  className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
                >
                  <X size={18} />
                </button>
              </div>

              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onClickCapture={handleClickCapture}
                className="relative bg-[#0F172A] flex items-center justify-center max-h-[75vh] touch-pan-y"
              >
                <img
                  src={currentSrc}
                  alt={`${title} — full-screen preview ${currentIndex + 1}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto max-w-full object-contain select-none"
                  draggable={false}
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePrev()}
                      aria-label="Previous screenshot"
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0F172A]/85 text-white border border-white/25 flex items-center justify-center hover:bg-[#334155] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNext()}
                      aria-label="Next screenshot"
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0F172A]/85 text-white border border-white/25 flex items-center justify-center hover:bg-[#334155] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="px-4 py-2.5 border-t border-[#334155] flex items-center justify-between gap-4 bg-[#1E293B]">
                  <span className="text-[11px] text-[#CBD5E1]">
                    Swipe or use arrows to switch screens
                  </span>
                  <div className="inline-flex items-center">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`View screenshot ${index + 1} of ${images.length}`}
                        className="py-1.5 px-1 flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className={cn(
                            "block h-1.5 rounded-sm transition-all",
                            index === currentIndex
                              ? "w-5 bg-white"
                              : "w-2 bg-white/45 hover:bg-white/80"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
