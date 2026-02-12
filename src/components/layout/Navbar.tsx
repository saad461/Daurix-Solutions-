"use client";

import React, { useState, useEffect } from "react";
import { Link } from "next-view-transitions";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-6",
        scrolled ? "bg-white/80 dark:bg-brand-charcoal/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 bg-brand-blue rounded-xl flex items-center justify-center group-hover:rotate-6 transition-all duration-300 shadow-[0_0_20px_rgba(0,122,255,0.3)]">
            <span className="text-white font-black text-2xl">D</span>
          </div>
          <span className="text-gray-900 dark:text-white font-bold text-xl tracking-tighter font-montserrat group-hover:text-brand-blue transition-colors">DAURIX SOLUTIONS</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-brand-offwhite/70 dark:text-brand-offwhite/70 hover:text-brand-blue dark:hover:text-brand-blue transition-all text-xs font-bold uppercase tracking-widest"
            >
              {item.name}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/contact">
            <Button size="sm" className="px-6">Get a Quote</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            className="text-gray-900 dark:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-charcoal border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-brand-offwhite/80 hover:text-brand-blue text-lg font-medium"
                >
                  {item.name}
                </Link>
              ))}
              <Button className="w-full">Get a Quote</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
