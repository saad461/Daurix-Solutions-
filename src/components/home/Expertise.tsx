"use client";

import React, { useState } from "react";
import { Section } from "@/components/layout/Section";
import { Link } from "next-view-transitions";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";

const saasTabs = [
  {
    id: "websites",
    label: "Business Sites",
    summary:
      "Fast, mobile-friendly company websites designed to build instant trust and convert visitors into inquiries.",
    metric: "Launch in 1–2 weeks",
  },
  {
    id: "mvp",
    label: "Startup MVPs",
    summary:
      "Focused Version 1 web apps with user login, clean dashboards, and flexible local or global payments so you can launch and test with real users.",
    metric: "Built to scale later",
  },
  {
    id: "updates",
    label: "Easy Hosting",
    summary:
      "Automatic deployments, SSL security, and clean code structure so your team can update content effortlessly.",
    metric: "Zero maintenance headaches",
  },
];

const aiTabs = [
  {
    id: "commerce",
    label: "Online Stores",
    summary:
      "Fast storefronts supporting COD, WhatsApp checkout, Safepay, PayFast, Shopify, or Stripe with smooth mobile browsing and inventory sync.",
    metric: "+45% mobile conversion lift",
  },
  {
    id: "ai",
    label: "Smart AI Tools",
    summary:
      "Practical AI assistants, document search, and automated workflows tailored to save your team hours every week.",
    metric: "Custom to your data",
  },
  {
    id: "calculators",
    label: "Custom Portals",
    summary:
      "Client portals, interactive estimators, and internal tools built around how your business actually operates.",
    metric: "Instant results",
  },
];

export const Expertise = () => {
  const [activeSaasTab, setActiveSaasTab] = useState(saasTabs[0].id);
  const [activeAiTab, setActiveAiTab] = useState(aiTabs[0].id);

  const currentSaas = saasTabs.find((t) => t.id === activeSaasTab) || saasTabs[0];
  const currentAi = aiTabs.find((t) => t.id === activeAiTab) || aiTabs[0];

  return (
    <Section id="expertise" className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#0F172A] mb-3">
              What We Build
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              Practical digital products built for real growth.
            </h2>
          </div>

          <Link
            href="/services"
            className="group text-sm font-semibold text-[#0F172A] hover:text-[#475569] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>See All Services</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Reveal delay={0} className="lg:col-span-2 min-w-0">
          <div className="h-full min-w-0 bg-[#1E293B] text-white border border-[#334155] rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 shadow-[0_20px_44px_-20px_rgba(30,41,59,0.45)] transition-transform duration-200 hover:-translate-y-1">
            <div className="space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#E2E8F0]">
                  01 · Core Focus
                </span>

                <div className="w-full sm:w-auto max-w-full overflow-x-auto pb-0.5 sm:pb-0">
                  <div
                    className="inline-flex items-center gap-1 p-1 bg-white/10 rounded-lg"
                    role="tablist"
                    aria-label="Core web and product offerings"
                  >
                    {saasTabs.map((tab) => {
                      const active = tab.id === activeSaasTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveSaasTab(tab.id)}
                          className={cn(
                            "px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer",
                            active
                              ? "bg-white text-[#1E293B]"
                              : "text-white/80 hover:text-white"
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                Websites &amp; Startup MVPs
              </h3>
              <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-2xl">
                Everything you need to launch online with confidence—from crisp company websites to complete Version 1 web apps with user accounts and payments.
              </p>
            </div>

            <div
              key={currentSaas.id}
              className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-panel-in"
            >
              <p className="text-xs md:text-sm text-white/90 leading-relaxed max-w-lg">
                {currentSaas.summary}
              </p>
              <span className="font-mono text-xs font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0">
                {currentSaas.metric}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60} className="lg:col-span-1">
          <div className="h-full bg-white border border-[#CBD5E1] rounded-2xl p-8 flex flex-col justify-between gap-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]">
            <div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] block mb-4">
                02
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#0F172A] mb-3">
                Custom Web Applications
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Tailored dashboards, booking workflows, and internal tools built specifically to replace messy spreadsheets.
              </p>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] flex flex-col gap-2 text-xs font-semibold text-[#0F172A]">
              <span>Clean admin &amp; client dashboards</span>
              <span>Third-party tool integrations</span>
              <span>Mobile-first responsive layouts</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90} className="lg:col-span-1">
          <div className="h-full bg-white border border-[#CBD5E1] rounded-2xl p-8 flex flex-col justify-between gap-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]">
            <div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] block mb-4">
                03
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#0F172A] mb-3">
                Safe Payments &amp; Data
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Protected customer logins, trusted checkout flows (Stripe, Safepay, PayFast &amp; COD), and clean database backups so your business stays safe.
              </p>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] flex flex-col gap-2 text-xs font-semibold text-[#0F172A]">
              <span>Role-based user permissions</span>
              <span>Local &amp; global payment flows</span>
              <span>Automated cloud backups</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-2 min-w-0">
          <div className="h-full min-w-0 bg-white border border-[#CBD5E1] rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]">
            <div className="space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A]">
                  04 · Growth &amp; Automation
                </span>

                <div className="w-full sm:w-auto max-w-full overflow-x-auto pb-0.5 sm:pb-0">
                  <div
                    className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
                    role="tablist"
                    aria-label="Commerce and automation offerings"
                  >
                    {aiTabs.map((tab) => {
                      const active = tab.id === activeAiTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveAiTab(tab.id)}
                          className={cn(
                            "px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer",
                            active
                              ? "bg-[#0F172A] text-white"
                              : "text-[#475569] hover:text-[#0F172A]"
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                Online Stores &amp; Practical AI
              </h3>
              <p className="text-sm md:text-base text-[#475569] leading-relaxed max-w-2xl">
                Custom online storefronts built for fast mobile checkout, paired with smart AI features like automated customer Q&amp;A and interactive calculators.
              </p>
            </div>

            <div
              key={currentAi.id}
              className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-panel-in"
            >
              <p className="text-xs md:text-sm text-[#0F172A] leading-relaxed max-w-lg">
                {currentAi.summary}
              </p>
              <span className="font-mono text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0">
                {currentAi.metric}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
