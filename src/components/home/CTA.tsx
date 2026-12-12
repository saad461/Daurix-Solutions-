"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Motion";

export const CTA = () => {
  return (
    <Section className="bg-[#F1F5F9]">
      <Reveal>
        <div className="relative bg-[#1E293B] bg-arch-grid-navy text-white rounded-2xl p-8 md:p-14 border border-[#334155] flex flex-col lg:flex-row lg:items-center justify-between gap-10 shadow-[0_24px_56px_-20px_rgba(30,41,59,0.45)] overflow-hidden">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-semibold text-[#CBD5E1]">
              Start Your Project
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
              Ready to launch your next website or app?
            </h2>
            <p className="text-[#E2E8F0] text-base leading-relaxed">
              Tell us what you want to build in a quick message, or use our interactive planner to get an instant timeline and budget estimate.
            </p>
          </div>

          <div className="flex flex-col lg:items-end gap-3 shrink-0">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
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
            <p className="text-xs text-[#CBD5E1]">
              Free 20-min chat · No obligation · 100% code ownership
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
