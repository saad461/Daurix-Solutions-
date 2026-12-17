import React, { Suspense } from "react";
import type { Metadata } from "next";
import ProjectPlanner from "@/components/ui/ProjectPlanner";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Website Cost Estimator (USD & PKR)",
  description:
    "Estimate your website, online store, or app budget in USD or PKR with a launch timeline, 40/30/30 milestones, and Year-1 running costs.",
  path: "/plan",
});

const plannerStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Daurix Project Budget Planner",
  description:
    "Free interactive estimator calculating indicative website, online store, and MVP budgets in USD or PKR along with milestones and launch timelines.",
  url: getAbsoluteUrl("/plan"),
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: getAbsoluteUrl("/"),
  },
};

export default function PlanPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(plannerStructuredData) }}
      />
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid print:hidden">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          Instant Cost &amp; Timeline Guide
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Project Budget Planner.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          Pick what you want to build, choose any features you need, and get a realistic price range and launch timeline in 30 seconds.
        </p>
      </Section>

      <Section className="py-12 pb-24 lg:py-16 bg-[#F1F5F9] print:bg-white print:p-0">
        <Suspense
          fallback={
            <div className="h-96 rounded-2xl border border-[#CBD5E1] bg-white flex items-center justify-center text-sm text-[#475569]">
              Loading project planner...
            </div>
          }
        >
          <ProjectPlanner />
        </Suspense>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border border-[#CBD5E1] rounded-2xl bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)] print:hidden">
          <div className="p-8 space-y-2">
            <span className="font-mono text-xs font-semibold text-[#0F172A] block">
              01
            </span>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Clear, Honest Pricing
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              No hidden retainers or surprise fees. You see a clear price range before we even hop on a call.
            </p>
          </div>
          <div className="p-8 space-y-2">
            <span className="font-mono text-xs font-semibold text-[#0F172A] block">
              02
            </span>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Weekly Live Previews
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              See your site or app take shape every week on a private preview link and request tweaks as we go.
            </p>
          </div>
          <div className="p-8 space-y-2">
            <span className="font-mono text-xs font-semibold text-[#0F172A] block">
              03
            </span>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Full Code Ownership
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Once launched, you own 100% of your website, design, domain, and source code with zero lock-in.
            </p>
          </div>
        </div>
        <div className="mt-8 border border-[#CBD5E1] rounded-2xl bg-white p-8 space-y-3 print:hidden">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            How this estimate works
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed max-w-3xl">
            Every range combines our base studio build rate with your chosen page count, optional features (such as COD or card payments, logins, blog/CMS, or SEO), content readiness, and delivery pace. PKR figures are converted from USD for easy comparison in Pakistan.
          </p>
          <p className="text-sm text-[#475569] leading-relaxed max-w-3xl">
            Third-party provider fees (like your domain name or paid hosting add-ons) are separated so you always see what goes to us versus your own accounts. Estimates are indicative guides—we confirm an exact fixed quote and 40 / 30 / 30 milestone schedule in writing before starting.
          </p>
        </div>
      </Section>
    </div>
  );
}
