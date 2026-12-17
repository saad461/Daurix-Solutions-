"use client";

import React, { useState, useEffect, useRef } from "react";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "Planner", href: "/plan" },
  { name: "About", href: "/about" },
];

const mobileNavItems = [{ name: "Home", href: "/" }, ...navItems];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 top-16 z-40 bg-[#0F172A]/35 backdrop-blur-[1px] md:hidden animate-panel-in print:hidden"
        />
      )}

      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b print:hidden",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-[#CBD5E1] shadow-[0_8px_24px_-16px_rgba(15,23,42,0.16)]"
            : "bg-white/95 backdrop-blur-sm border-[#E2E8F0]"
        )}
      >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-3 lg:gap-8">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 hover:text-[#475569] transition-colors"
        >
          Daurix Solutions
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-8" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium whitespace-nowrap shrink-0 transition-colors relative py-1",
                  isActive
                    ? "text-[#0F172A] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#0F172A]"
                    : "text-[#475569] hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#94A3B8]"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <CurrencyToggle />
          <Link
            href="/contact"
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] inline-flex items-center"
          >
            Start a Project
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-1.5 shrink-0">
          <CurrencyToggle />
          <button
            type="button"
            className="text-[#0F172A] p-2 -mr-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-[#F1F5F9]"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none"
      >
        <div
          className="h-full w-full bg-[#0F172A] origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-6 py-4 shadow-[0_18px_36px_-16px_rgba(15,23,42,0.2)]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {mobileNavItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-base py-3 px-3 rounded-lg min-h-[44px] flex items-center justify-between transition-colors",
                    isActive
                      ? "bg-[#F1F5F9] text-[#0F172A] font-semibold"
                      : "text-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#475569] font-medium"
                  )}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-sm bg-[#0F172A]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-3 w-full py-3 px-4 text-center text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg min-h-[44px] flex items-center justify-center transition-colors"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      )}
      </header>
    </>
  );
};
