"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Motion";

const partners = [
  { index: "01", name: "Next.js & React", role: "Fast, SEO-friendly websites & web apps" },
  { index: "02", name: "Vercel", role: "Instant global hosting & automatic SSL" },
  { index: "03", name: "Supabase & Postgres", role: "Secure user logins & databases" },
  { index: "04", name: "Payments & Commerce", role: "COD, Safepay, PayFast, Stripe & Shopify" },
  { index: "05", name: "OpenAI & Gemini", role: "Practical AI search & assistants" },
  { index: "06", name: "Tailwind CSS", role: "Clean mobile-first UI design" },
];

export const Ecosystem = () => {
  return (
    <Section className="bg-white border-b border-[#CBD5E1]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold text-[#0F172A]">
            Trusted Tech Stack
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
            Built with reliable tools you actually own.
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            We use widely trusted, open-standard platforms instead of fragile templates—so your site stays fast, affordable to run, and easy for any developer to maintain later.
          </p>

          <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono font-semibold text-[#0F172A]">
            <span>100% Code Ownership</span>
            <span className="text-[#94A3B8]" aria-hidden="true">·</span>
            <span>No Lock-In</span>
            <span className="text-[#94A3B8]" aria-hidden="true">·</span>
            <span className="tabular-nums">99.9% Uptime</span>
            <span className="text-[#94A3B8]" aria-hidden="true">·</span>
            <span>Mobile Ready</span>
          </div>
        </Reveal>

        <Reveal delay={60} className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#CBD5E1] rounded-2xl bg-[#F8FAFC] overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
            {partners.map((partner, idx) => (
              <div
                key={partner.name}
                className={`group p-6 md:p-7 border-[#CBD5E1] bg-white transition-colors duration-150 hover:bg-[#F8FAFC] ${
                  idx < 4 ? "border-b" : idx === 4 ? "border-b sm:border-b-0" : ""
                } ${idx % 2 === 0 ? "sm:border-r" : ""}`}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-[#0F172A] block mb-2">
                  {partner.index}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#475569] mb-1 transition-colors">
                  {partner.name}
                </h3>
                <p className="text-xs text-[#475569]">{partner.role}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
