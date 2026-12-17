"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Motion";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPrice } from "@/lib/currency";

const verifiedOutcomes = [
  {
    project: "Byon.site",
    category: "Industrial SaaS",
    slug: "byon-site",
    metric: "90%",
    metricLabel: "Simpler CAD path geometry",
    summary:
      "Replaced heavy manual cleanup with sub-50ms browser processing for precision laser-cutting exports.",
  },
  {
    project: "Musarat Boutique",
    category: "Luxury E-commerce",
    slug: "musarat-boutique",
    metric: "+45%",
    metricLabel: "Mobile checkout conversion",
    summary:
      "Upgraded a slow legacy shop into a fast mobile storefront with sub-200ms transitions and Stripe checkout.",
  },
  {
    project: "FitNeura",
    category: "Health-Tech Web App",
    slug: "fitneura",
    metric: "5,000+",
    metricLabel: "Monthly calculations run",
    summary:
      "Built 20+ fitness and nutrition calculators with instant personalized PDF roadmaps in under 2 seconds.",
  },
  {
    project: "Aaleimran Organization",
    category: "Non-Profit Portal",
    slug: "aaleimran-welfare",
    metric: "100%",
    metricLabel: "Public donation transparency",
    summary:
      "Delivered real-time tracking for 25+ mosques, 150+ homes, and 1,000+ monthly food distributions.",
  },
];

export const ClientOutcomes = () => {
  const { currency } = useCurrency();
  const starterPrice = formatPrice(60, currency);
  const trustGuarantees = [
    `Starter websites from ${starterPrice} so new businesses can start small`,
    "Weekly live preview links before final handover",
    "100% ownership of your website, domain, and code",
  ];
  return (
    <Section className="bg-[#F8FAFC] border-b border-[#CBD5E1]">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E2E8F0]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F172A] mb-2">
              Verified Project Outcomes
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              Real results across every shipped build.
            </h2>
          </div>

          <Link
            href="/services#packages"
            className="group text-sm font-semibold text-[#0F172A] hover:text-[#475569] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>See Starter Packages (From {starterPrice})</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {verifiedOutcomes.map((item, idx) => (
          <Reveal key={item.slug} delay={idx * 50}>
            <Link
              href={`/portfolio/${item.slug}`}
              className="group h-full bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.16)]"
            >
              <div className="space-y-4">
                <div className="flex flex-col gap-0.5 text-xs">
                  <span className="font-semibold text-[#0F172A]">
                    {item.project}
                  </span>
                  <span className="text-[#475569]">{item.category}</span>
                </div>

                <div>
                  <span className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] block">
                    {item.metric}
                  </span>
                  <span className="text-xs font-semibold text-[#334155] mt-1 block">
                    {item.metricLabel}
                  </span>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] group-hover:text-[#475569] transition-colors">
                <span>Read Case Study</span>
                <ArrowRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-8 p-6 rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="font-display text-sm font-bold text-[#0F172A] shrink-0">
            Built for Long-Term Trust:
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {trustGuarantees.map((guarantee) => (
              <span
                key={guarantee}
                className="inline-flex items-center gap-2 text-xs md:text-sm text-[#334155]"
              >
                <Check size={14} className="text-[#0F172A] shrink-0" />
                <span>{guarantee}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
