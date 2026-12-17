"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ArrowRight, Check, ChevronDown, Cpu, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Service as ServiceType } from "@/lib/data";
import { Reveal } from "@/components/ui/Motion";
import { FAQSection } from "@/components/ui/FAQSection";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { USD_TO_PKR_RATE, formatPrice, type CurrencyCode } from "@/lib/currency";
import { siteConfig } from "@/lib/site-config";
import systemsDetailImg from "@/assets/images/services_systems_detail_1796982879205.webp";

const techStack = [
  { index: "01", name: "React 19", category: "Interactive UI" },
  { index: "02", name: "Next.js 16", category: "Fast Web Framework" },
  { index: "03", name: "TypeScript", category: "Reliable Codebase" },
  { index: "04", name: "Python", category: "AI & Automation" },
  { index: "05", name: "PostgreSQL", category: "Database Storage" },
  { index: "06", name: "Supabase", category: "User Logins & Data" },
  { index: "07", name: "Safepay, Stripe & Shopify", category: "Local & Global Checkout" },
  { index: "08", name: "Vercel", category: "Fast Cloud Hosting" },
];

const starterPackages = [
  {
    typeId: "website",
    label: "Best for Starting Out",
    name: "Starter Website",
    basePriceUsd: 60,
    timeline: "1–2 weeks",
    bestFor: "Introductory rate for new businesses and founders needing a clean, trustworthy online presence fast.",
    includes: [
      "Clean mobile-friendly landing site (up to 4 sections/pages)",
      "Fast page speed & basic Google SEO setup",
      "Contact form wired to your inbox",
      "Domain, SSL & 100% code ownership",
    ],
    featured: true,
  },
  {
    typeId: "ecommerce",
    label: "For Online Sellers",
    name: "Online Store",
    basePriceUsd: 250,
    timeline: "2–4 weeks",
    bestFor: "Retailers and boutiques in Pakistan or abroad ready to sell smoothly on mobile and desktop.",
    includes: [
      "Product catalog, filters & shopping cart",
      "COD, WhatsApp, Safepay, PayFast, or Stripe/Shopify checkout",
      "Inventory & order email notifications",
      "Mobile-first product galleries",
    ],
  },
  {
    typeId: "mvp",
    label: "For New Products",
    name: "Startup MVP",
    basePriceUsd: 550,
    timeline: "3–6 weeks",
    bestFor: "Founders launching a Version 1 software product, client portal, or AI tool.",
    includes: [
      "User sign-up, login & private dashboards",
      "Database setup & flexible billing",
      "Optional AI assistant or workflow tools",
      "Weekly live preview builds",
    ],
  },
];

type ComparisonCell = boolean | string;

function getComparisonRows(currency: CurrencyCode): Array<{
  feature: string;
  starter: ComparisonCell;
  store: ComparisonCell;
  mvp: ComparisonCell;
}> {
  const payAddon = formatPrice(80, currency);
  const authAddon = formatPrice(60, currency);
  const cmsAddon = formatPrice(50, currency);
  return [
    {
      feature: "Best For",
      starter: "New businesses & founders",
      store: "Retailers & boutiques",
      mvp: "New software products",
    },
    {
      feature: "Pages / Screens",
      starter: "1–4 pages",
      store: "Storefront + catalog",
      mvp: "Core app + dashboard",
    },
    {
      feature: "Mobile-First Design",
      starter: true,
      store: true,
      mvp: true,
    },
    {
      feature: "Contact / Inquiry Form",
      starter: true,
      store: true,
      mvp: true,
    },
    {
      feature: "Basic SEO & Speed",
      starter: true,
      store: true,
      mvp: true,
    },
    {
      feature: "Cart, COD & Checkout",
      starter: false,
      store: true,
      mvp: `Billing add-on (+${payAddon})`,
    },
    {
      feature: "User Login & Dashboards",
      starter: `Add-on (+${authAddon})`,
      store: `Add-on (+${authAddon})`,
      mvp: true,
    },
    {
      feature: "Easy Content Editing (CMS)",
      starter: `Add-on (+${cmsAddon})`,
      store: `Add-on (+${cmsAddon})`,
      mvp: `Add-on (+${cmsAddon})`,
    },
    {
      feature: "Revision Rounds",
      starter: "2 rounds",
      store: "2 rounds",
      mvp: "3 rounds",
    },
    {
      feature: "Typical Delivery",
      starter: "1–2 weeks",
      store: "2–4 weeks",
      mvp: "3–6 weeks",
    },
    {
      feature: "Free Post-Launch Support",
      starter: "14 days",
      store: "14 days",
      mvp: "21 days",
    },
    {
      feature: "100% Code Ownership",
      starter: true,
      store: true,
      mvp: true,
    },
  ];
}

function renderComparisonCell(value: ComparisonCell) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center text-[#0F172A]">
        <Check size={16} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-[#94A3B8]">
        <Minus size={15} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="tabular-nums">{value}</span>;
}

function getPlannerTypeForService(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("store")) return "ecommerce";
  if (lower.includes("mvp") || lower.includes("saas")) return "mvp";
  if (lower.includes("tool") || lower.includes("ai")) return "custom";
  return "website";
}

export default function ServicesClient({ services }: { services: ServiceType[] }) {
  const [openService, setOpenService] = useState<string | null>(
    services[0]?.title || null
  );
  const [imgError, setImgError] = useState(false);
  const { currency } = useCurrency();
  const comparisonRows = getComparisonRows(currency);

  return (
    <>
      <Section className="py-12 md:py-20 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A] mb-8">
              How We Can Help
            </h2>

            <div className="border border-[#CBD5E1] rounded-2xl bg-white divide-y divide-[#E2E8F0] overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
              {services.map((service, index) => {
                const isOpen = openService === service.title;
                const plannerType = getPlannerTypeForService(service.title);
                return (
                  <div key={service.title}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenService(isOpen ? null : service.title)
                      }
                      aria-expanded={isOpen}
                      className={cn(
                        "w-full flex items-center justify-between gap-4 p-6 md:p-7 text-left transition-colors duration-150 cursor-pointer",
                        isOpen
                          ? "bg-[#0F172A] text-white"
                          : "bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                      )}
                    >
                      <div className="flex items-center gap-5">
                        <span
                          className={cn(
                            "font-mono tabular-nums text-xs font-semibold",
                            isOpen ? "text-[#E2E8F0]" : "text-[#0F172A]"
                          )}
                        >
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-lg md:text-xl font-bold">
                          {service.title}
                        </h3>
                      </div>
                      <ChevronDown
                        size={18}
                        className={cn(
                          "shrink-0 transition-transform duration-200",
                          isOpen
                            ? "rotate-180 text-white"
                            : "text-[#475569]"
                        )}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 md:px-7 py-6 pl-14 md:pl-16 space-y-5 bg-[#F8FAFC] text-[#0F172A] border-t border-[#F1F5F9] animate-panel-in">
                        <p className="text-[#334155] text-sm md:text-base leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E2E8F0]">
                          <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {service.features.map((feature) => (
                              <span
                                key={feature}
                                className="text-xs font-semibold text-[#0F172A]"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/plan?type=${plannerType}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#475569] transition-colors whitespace-nowrap"
                          >
                            <span>Price This Build</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-5 lg:mt-16">
            <div className="group aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] shadow-[0_20px_44px_-20px_rgba(15,23,42,0.16)]">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#475569]">
                  <Cpu size={28} className="mb-3 opacity-60" />
                  <p className="font-display font-semibold text-[#0F172A]">
                    Modern Web &amp; App Studio
                  </p>
                </div>
              ) : (
                <img
                  src={systemsDetailImg.src}
                  alt="Clean hardware and architectural design workspace detail"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              )}
            </div>
            <p className="text-xs text-[#475569] mt-3">
              Clean, modular codebases built to load fast and stay easy to update.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section
        id="packages"
        className="bg-[#F1F5F9] border-y border-[#CBD5E1] scroll-mt-20"
      >
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0F172A] mb-2">
                Starter Packages
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-[#0F172A]">
                Compare popular ways to start.
              </h2>
            </div>
            <CurrencyToggle size="md" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {starterPackages.map((pkg) => (
            <div
              key={pkg.typeId}
              className={cn(
                "rounded-2xl p-7 flex flex-col justify-between gap-6 border transition-all duration-200 hover:-translate-y-1",
                pkg.featured
                  ? "bg-[#1E293B] text-white border-[#334155] shadow-[0_20px_44px_-20px_rgba(30,41,59,0.45)]"
                  : "bg-white text-[#0F172A] border-[#CBD5E1] shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]"
              )}
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={cn(
                        "font-semibold",
                        pkg.featured ? "text-[#E2E8F0]" : "text-[#475569]"
                      )}
                    >
                      {pkg.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono font-semibold tabular-nums whitespace-nowrap",
                        pkg.featured ? "text-[#CBD5E1]" : "text-[#475569]"
                      )}
                    >
                      {pkg.timeline}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {pkg.name}
                  </h3>
                </div>

                <div className="font-mono tabular-nums text-2xl font-bold">
                  From {formatPrice(pkg.basePriceUsd, currency)}
                </div>

                <p
                  className={cn(
                    "text-sm leading-relaxed",
                    pkg.featured ? "text-white/85" : "text-[#475569]"
                  )}
                >
                  {pkg.bestFor}
                </p>

                <ul className="space-y-2.5 pt-3 border-t border-current/15">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs md:text-sm"
                    >
                      <Check
                        size={15}
                        className={cn(
                          "mt-0.5 shrink-0",
                          pkg.featured ? "text-[#E2E8F0]" : "text-[#0F172A]"
                        )}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/plan?type=${pkg.typeId}`}
                className={cn(
                  "w-full py-3 px-4 text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[42px]",
                  pkg.featured
                    ? "bg-white text-[#0F172A] hover:bg-[#F1F5F9]"
                    : "bg-[#0F172A] text-white hover:bg-[#334155]"
                )}
              >
                <span>Price This Build</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <Reveal delay={80} className="mt-10 md:mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-lg md:text-xl font-bold text-[#0F172A]">
                Side-by-side breakdown
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                Optional add-ons match the exact rates in our Project Budget Planner.
              </p>
            </div>
            <Link
              href="/plan?type=custom"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#475569] transition-colors whitespace-nowrap"
            >
              <span>Need a custom portal (from {formatPrice(400, currency)})?</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="border border-[#CBD5E1] rounded-2xl bg-white overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#CBD5E1] text-xs">
                    <th
                      scope="col"
                      className="py-4 px-5 md:px-6 font-semibold text-[#475569] w-[31%]"
                    >
                      Feature
                    </th>
                    <th
                      scope="col"
                      className="py-4 px-5 font-display font-bold text-[#0F172A] bg-[#F8FAFC] border-x border-[#E2E8F0] text-center w-[23%]"
                    >
                      <span className="block text-sm">Starter Website</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#475569] mt-0.5 block">
                        From {formatPrice(60, currency)}
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="py-4 px-5 font-display font-bold text-[#0F172A] border-r border-[#E2E8F0] text-center w-[23%]"
                    >
                      <span className="block text-sm">Online Store</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#475569] mt-0.5 block">
                        From {formatPrice(250, currency)}
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="py-4 px-5 font-display font-bold text-[#0F172A] text-center w-[23%]"
                    >
                      <span className="block text-sm">Startup MVP</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#475569] mt-0.5 block">
                        From {formatPrice(550, currency)}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-xs md:text-[13px]">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F8FAFC]/60 transition-colors">
                      <th
                        scope="row"
                        className="py-3.5 px-5 md:px-6 font-semibold text-[#0F172A]"
                      >
                        {row.feature}
                      </th>
                      <td className="py-3.5 px-5 text-center text-[#0F172A] bg-[#F8FAFC] border-x border-[#E2E8F0] font-medium">
                        {renderComparisonCell(row.starter)}
                      </td>
                      <td className="py-3.5 px-5 text-center text-[#334155] border-r border-[#E2E8F0]">
                        {renderComparisonCell(row.store)}
                      </td>
                      <td className="py-3.5 px-5 text-center text-[#334155]">
                        {renderComparisonCell(row.mvp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[11px] text-[#475569] mt-2.5 md:hidden">
            Swipe table sideways to compare all three packages.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 border border-[#CBD5E1] rounded-xl bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] overflow-hidden text-xs">
            <div className="p-4 sm:p-5 space-y-1">
              <p className="font-semibold text-[#0F172A]">
                Accepted Payments — Pakistan (PKR)
              </p>
              <p className="text-[#475569] leading-relaxed">
                {siteConfig.localPaymentMethods.join(" · ")}
              </p>
            </div>
            <div className="p-4 sm:p-5 space-y-1">
              <p className="font-semibold text-[#0F172A]">
                Accepted Payments — International (USD)
              </p>
              <p className="text-[#475569] leading-relaxed">
                {siteConfig.internationalPaymentMethods.join(" · ")}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#475569] mt-2.5 leading-relaxed">
            {currency === "PKR"
              ? `PKR figures are approximate (1 USD = Rs. ${USD_TO_PKR_RATE}, rounded to the nearest Rs. 500) — your final quote is locked in your chosen currency. `
              : ""}
            Account details are shared privately once your scope is confirmed.
          </p>
        </Reveal>
      </Section>

      <Section className="bg-white border-b border-[#CBD5E1]">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#0F172A] mb-2">
              Modern Stack
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-[#0F172A]">
              Tools We Build With
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="grid grid-cols-2 md:grid-cols-4 border border-[#CBD5E1] rounded-2xl bg-white overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
            {techStack.map((tech, idx) => (
              <div
                key={tech.name}
                className={cn(
                  "group p-6 border-[#E2E8F0] transition-colors duration-150 hover:bg-[#F8FAFC]",
                  idx < 6 ? "border-b" : "",
                  idx >= 4 ? "md:border-b-0" : "",
                  idx % 2 === 0 ? "border-r" : "",
                  idx % 4 !== 3 ? "md:border-r" : "md:border-r-0"
                )}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-[#0F172A] block mb-2">
                  {tech.index}
                </span>
                <span className="font-display font-bold text-base text-[#0F172A] group-hover:text-[#475569] block mb-1 transition-colors">
                  {tech.name}
                </span>
                <span className="text-xs text-[#475569]">{tech.category}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
        <FAQSection />
      </Section>
    </>
  );
}
