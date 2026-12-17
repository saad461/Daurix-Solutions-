import React from "react";
import { Link } from "next-view-transitions";
import { MessageCircle } from "lucide-react";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";

const footerLinks = {
  Practice: [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "Project Planner", href: "/plan" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#CBD5E1] pt-16 pb-20 sm:pb-10 px-6 md:px-10 text-[#0F172A] print:hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#E2E8F0]">
          <div className="md:col-span-6 space-y-5">
            <Link
              href="/"
              className="font-display font-bold text-lg tracking-tight text-[#0F172A] inline-block hover:text-[#475569] transition-colors"
            >
              {siteConfig.name}
            </Link>
            <p className="text-[#475569] text-sm leading-relaxed max-w-md">
              Website design and custom software built cleanly for startups and growing brands. Remote-first, serving clients in Pakistan and worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[#0F172A] hover:text-[#475569] transition-colors font-semibold"
              >
                {siteConfig.email}
              </a>
              <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">·</span>
              <a
                href={siteConfig.phoneHref}
                className="text-[#475569] hover:text-[#0F172A] transition-colors font-mono tabular-nums text-xs whitespace-nowrap"
              >
                {siteConfig.phone}
              </a>
              <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">·</span>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#475569] transition-colors whitespace-nowrap"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-sm text-[#0F172A] mb-4">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.Practice.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#475569] hover:text-[#0F172A] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-sm text-[#0F172A] mb-4">Legal</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.Legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#475569] hover:text-[#0F172A] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#64748B]">
          <p>© 2026 Daurix Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <p>{siteConfig.languages}</p>
            <CurrencyToggle />
          </div>
        </div>
      </div>
    </footer>
  );
};
