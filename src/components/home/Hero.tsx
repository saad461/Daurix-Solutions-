"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";
import { ArrowRight, Building2 } from "lucide-react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPrice } from "@/lib/currency";
import heroStudioImg from "@/assets/images/hero_engineering_studio_1796982876544.webp";

const proofMetrics = [
  { value: "1–6 Weeks", label: "Typical launch for websites & MVPs" },
  { value: "5+ Live", label: "Real client products shipped" },
  { value: "99.9%", label: "Reliable hosting & checkout uptime" },
  { value: "+45%", label: "Mobile sales conversion lift" },
];

export const Hero = () => {
  const [imgError, setImgError] = useState(false);
  const { currency } = useCurrency();

  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 px-6 md:px-10 bg-white bg-arch-grid border-b border-[#CBD5E1] overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p
                className="text-xs font-semibold text-[#475569] tracking-wide mb-5 animate-enter-up"
                style={{ animationDelay: "0ms" }}
              >
                Web Design &amp; Software Studio · Built for Growing Businesses
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#0F172A] leading-[1.04] text-[clamp(2.5rem,4.5vw,4.1rem)] mb-6 animate-enter-up"
                style={{ animationDelay: "70ms" }}
              >
                Websites and apps built to{" "}
                <span className="text-[#475569]">grow your business.</span>
              </h1>

              <p
                className="text-base md:text-lg text-[#475569] leading-relaxed max-w-xl mb-8 animate-enter-up"
                style={{ animationDelay: "140ms" }}
              >
                Daurix Solutions builds fast business websites, high-converting online stores, and custom web apps for startups and growing brands in Pakistan and worldwide—with clear USD &amp; PKR pricing and direct communication.
              </p>
            </div>

            <div
              className="space-y-3 pt-2 animate-enter-up"
              style={{ animationDelay: "210ms" }}
            >
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[46px] shadow-[0_12px_24px_-10px_rgba(15,23,42,0.32)] hover:-translate-y-0.5"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/portfolio"
                  className="group px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <span>See Our Work</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </Link>
              </div>
              <p className="text-xs text-[#475569]">
                Starter websites from{" "}
                <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                  {formatPrice(60, currency)}
                </span>{" "}
                · Free 20-min chat · 100% code ownership
              </p>
            </div>
          </div>

          <div
            className="lg:col-span-6 animate-enter-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="group relative w-full h-full min-h-[320px] lg:min-h-[450px] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.18)]">
              {imgError ? (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center text-[#475569]">
                  <Building2 size={32} className="mb-3 opacity-60" />
                  <p className="font-display font-semibold text-[#0F172A]">
                    Daurix Web &amp; Software Studio
                  </p>
                  <p className="text-xs mt-1">
                    Clean design, fast builds, and reliable launch support
                  </p>
                </div>
              ) : (
                <>
                  <img
                    src={heroStudioImg.src}
                    alt="Daurix Solutions modern web and software studio workspace"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/40 to-transparent flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-[#E2E8F0]">
                        Direct Founder Collaboration
                      </p>
                      <p className="font-display text-sm md:text-base font-semibold text-white mt-0.5">
                        Clear Timelines · Honest Communication · Real Results
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#CBD5E1] rounded-xl bg-[#F8FAFC] mt-12 shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)] overflow-hidden animate-enter-up"
          style={{ animationDelay: "260ms" }}
        >
          {proofMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-2 bg-white hover:bg-[#F8FAFC] transition-colors duration-150 border-[#CBD5E1] ${
                idx < 2 ? "border-b lg:border-b-0" : ""
              } ${idx % 2 === 0 ? "border-r" : ""} ${
                idx < 3 ? "lg:border-r" : "lg:border-r-0"
              }`}
            >
              <span className="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#0F172A]">
                {metric.value}
              </span>
              <span className="text-xs md:text-sm font-medium text-[#334155] leading-snug">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
