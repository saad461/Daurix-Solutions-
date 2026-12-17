"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageSquare, X } from "lucide-react";
import { Advisor } from "@/components/ai/Advisor";

export const FloatingContact = () => {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isAdvisorOpen = !isContactPage && openedPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };

    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isAdvisorOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedPath(null);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenedPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isAdvisorOpen]);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const isPlanPage = pathname === "/plan";

  return (
    <div
      ref={containerRef}
      className={`fixed right-3 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none print:hidden ${
        isPlanPage ? "bottom-[72px] lg:bottom-6" : "bottom-3 sm:bottom-6"
      }`}
    >
      {isAdvisorOpen && (
        <div className="pointer-events-auto animate-panel-in">
          <Advisor
            mode="floating"
            isOpen={isAdvisorOpen}
            onClose={() => setOpenedPath(null)}
          />
        </div>
      )}

      <div className="flex items-center gap-2">
        {showBackToTop && !isAdvisorOpen && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="pointer-events-auto h-10 px-3 sm:h-11 sm:px-3.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] hover:border-[#0F172A] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.18)] transition-all duration-150 hover:-translate-y-0.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer animate-panel-in"
          >
            <ArrowUp size={14} />
            <span>Top</span>
          </button>
        )}

        {!isContactPage && (
          <button
            type="button"
            onClick={() =>
              setOpenedPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={
              isAdvisorOpen ? "Close Project Advisor" : "Open Project Advisor"
            }
            aria-expanded={isAdvisorOpen}
            className="pointer-events-auto h-10 px-3 sm:h-11 sm:px-4 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold border border-[#334155] shadow-[0_14px_32px_-8px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAdvisorOpen ? (
              <>
                <X size={15} />
                <span>Close</span>
              </>
            ) : (
              <>
                <MessageSquare size={15} />
                <span>Project Advisor</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
