import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import PortfolioClient from "./PortfolioClient";
import { getProjects } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore shipped websites, Shopify and custom online stores, startup web apps, non-profit portals, and AI tools built by Daurix Solutions.",
  path: "/portfolio",
});

async function PortfolioGrid() {
  const projects = await getProjects();
  return <PortfolioClient projects={projects} />;
}

export default function PortfolioPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          Our Work
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Websites and apps launched for real clients.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          Browse our recent launches across online stores, startup apps, non-profit portals, and smart AI tools. Compare{" "}
          <Link href="/services" className="font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#475569]">
            our services
          </Link>{" "}
          or use the{" "}
          <Link href="/plan" className="font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#475569]">
            budget planner
          </Link>{" "}
          to price a similar build in USD or PKR.
        </p>
      </Section>

      <Suspense
        fallback={
          <div className="h-96 flex items-center justify-center text-[#475569] text-sm">
            Loading projects...
          </div>
        }
      >
        <PortfolioGrid />
      </Suspense>

      <Section className="pt-8 bg-[#F1F5F9]">
        <div className="bg-[#1E293B] bg-arch-grid-navy text-white rounded-2xl p-8 md:p-14 border border-[#334155] flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_48px_-20px_rgba(30,41,59,0.4)]">
          <div className="max-w-xl space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
              Have a project idea you want to build?
            </h2>
            <p className="text-[#E2E8F0] text-sm md:text-base">
              Tell us what you are looking for or use our quick budget estimator before booking a free chat.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/contact"
              className="group px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 min-h-[46px] shadow-sm"
            >
              <span>Book a Free Chat</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/plan"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/50 hover:bg-white/20 rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap shrink-0 min-h-[46px]"
            >
              Estimate Your Budget
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
