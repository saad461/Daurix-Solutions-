"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";
import { Section } from "@/components/layout/Section";
import { ArrowRight, Compass, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Motion";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPrice } from "@/lib/currency";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";
import aboutAtelierImg from "@/assets/images/about_architecture_atelier_1796982877412.webp";

const snapshotStats = [
  { value: "5", label: "Shipped client projects" },
  { value: "40 / 30 / 30", label: "Milestone billing split" },
  { value: "< 24 hrs", label: "Typical reply time (PKT)" },
  { value: "100%", label: "Code & domain ownership" },
];

const bestFitClients = [
  {
    index: "01",
    title: "Pakistani Brands & COD Stores",
    description:
      "Local businesses and retail labels launching fast websites or online stores with Cash on Delivery, WhatsApp ordering, Safepay, or PayFast.",
  },
  {
    index: "02",
    title: "International Founders",
    description:
      "Small businesses and founders abroad looking for direct engineering quality, clear USD invoicing, and Stripe or Shopify checkout.",
  },
  {
    index: "03",
    title: "Non-Profits & Academies",
    description:
      "Welfare foundations, community organizations, and educators needing trustworthy portals, donation pages, or structured learning tools.",
  },
  {
    index: "04",
    title: "Startups Building a V1 MVP",
    description:
      "Early-stage founders turning an idea into a focused, working web app or AI-assisted tool using clean React and Next.js code.",
  },
];

const steps = [
  {
    index: "01",
    title: "Chat",
    description:
      "We learn about your business goals, audience, and budget in plain English or Urdu.",
  },
  {
    index: "02",
    title: "Plan",
    description:
      "You get a clear feature list, timeline, and price range before we start.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "We design and code your site or app with weekly live preview links.",
  },
  {
    index: "04",
    title: "Test",
    description:
      "We check every button, form, and mobile screen so launch day goes smoothly.",
  },
  {
    index: "05",
    title: "Launch",
    description:
      "Your site goes live on your domain and you receive full ownership of everything.",
  },
];

const values = [
  {
    index: "01",
    title: "Clear Communication",
    description:
      "No confusing tech jargon or ghosting. You get honest updates, live weekly previews, and quick answers.",
  },
  {
    index: "02",
    title: "Quality Over Shortcuts",
    description:
      "Clean, fast-loading websites and apps built carefully—not bloated templates that break six months later.",
  },
  {
    index: "03",
    title: "100% Ownership",
    description:
      "We set up everything under your accounts and hand over clean code so you are never locked into us.",
  },
];

export default function AboutClient() {
  const [imgError, setImgError] = useState(false);
  const { currency } = useCurrency();

  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          About Daurix Solutions
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Modern websites and apps built with care.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          We are a hands-on web design and software studio helping founders, startups, and small businesses in Pakistan and worldwide launch fast, reliable digital products.
        </p>
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#CBD5E1] rounded-xl bg-white mt-10 overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)] animate-enter-up"
          style={{ animationDelay: "190ms" }}
        >
          {snapshotStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 flex flex-col justify-between gap-1.5 border-[#CBD5E1] ${
                idx < 2 ? "border-b lg:border-b-0" : ""
              } ${idx % 2 === 0 ? "border-r" : ""} ${
                idx < 3 ? "lg:border-r" : "lg:border-r-0"
              }`}
            >
              <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#0F172A]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[#475569] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-14 md:py-20 border-b border-[#CBD5E1] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#475569]">
                Direct Builder-Led Studio · Based in Pakistan
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
                Why We Started Daurix
              </h2>
            </div>
            <div className="space-y-5 text-[#475569] text-base leading-relaxed">
              <p>
                Too many businesses get stuck between overpriced agencies built for enterprise budgets and rushed freelancers who deliver messy templates. Daurix Solutions was created to offer something more practical: clean, modern web engineering at honest USD and PKR prices.
              </p>
              <p>
                Because you work directly with the builder from day one, nothing gets lost in translation. You speak in plain English or Urdu, see real progress on weekly preview links, and launch with software you actually understand and own.
              </p>
              <p>
                Across 5 shipped projects—including welfare portals, Shopify and custom online stores, a fitness calculator app, and an AI learning platform—we bring the same focus, speed, and accountability to every new build.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-6">
            <div className="group aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] shadow-[0_20px_44px_-20px_rgba(15,23,42,0.16)]">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#475569]">
                  <Compass size={28} className="mb-3 opacity-60" />
                  <p className="font-display font-semibold text-[#0F172A]">
                    Daurix Solutions Studio
                  </p>
                </div>
              ) : (
                <img
                  src={aboutAtelierImg.src}
                  alt="Daurix Solutions builder sketching website architecture notes beside a laptop on a clean studio desk"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              )}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="py-14 md:py-20 bg-[#F8FAFC] border-b border-[#CBD5E1]">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold text-[#0F172A] mb-2">
              Ideal Fit
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
              Who We Work Best With
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bestFitClients.map((client, idx) => (
            <Reveal key={client.title} delay={idx * 50}>
              <div className="h-full bg-white border border-[#CBD5E1] rounded-2xl p-7 space-y-2.5 transition-all duration-200 hover:border-[#0F172A] hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.14)]">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#475569] block">
                  {client.index}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {client.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {client.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-[#475569] border-t border-[#CBD5E1] pt-5">
          <span className="font-semibold text-[#0F172A]">What we skip:</span>{" "}
          bloated pre-made templates, 100% upfront payment demands, and forced monthly agency retainers.
        </p>
      </Section>

      <Section className="py-14 md:py-20 bg-[#1E293B] bg-arch-grid-navy text-white">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#E2E8F0] mb-2">
              Methodology
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Our Five-Stage Delivery Approach
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-5 border border-white/20 rounded-2xl bg-white/5 divide-y md:divide-y-0 md:divide-x divide-white/15 overflow-hidden">
            {steps.map((step) => (
              <div
                key={step.index}
                className="p-6 space-y-3 hover:bg-white/10 transition-colors"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#E2E8F0] block">
                  {step.index}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-xs md:text-sm text-white/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section className="bg-[#F1F5F9] border-t border-[#CBD5E1]">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#0F172A] mb-2">
              Operating Principles
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0F172A]">
              What Guides Every Engagement
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value, idx) => (
            <Reveal key={value.title} delay={idx * 60}>
              <div className="h-full bg-white border border-[#CBD5E1] rounded-2xl p-8 space-y-3 transition-all duration-200 hover:-translate-y-1 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]">
                <span className="font-mono text-xs font-semibold text-[#0F172A] block">
                  {value.index}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {value.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white border-t border-[#CBD5E1] space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#CBD5E1] rounded-2xl bg-[#F8FAFC] divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1] overflow-hidden">
          <div className="p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F172A]">
              Location &amp; Languages
            </p>
            <p className="text-sm font-medium text-[#334155]">
              {siteConfig.location}
            </p>
            <p className="text-xs text-[#475569]">{siteConfig.languages}</p>
          </div>
          <div className="p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F172A]">
              Pakistan Payments (PKR)
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              {siteConfig.localPaymentMethods.join(" · ")}
            </p>
            <p className="text-xs text-[#475569]">
              Account details shared privately once confirmed.
            </p>
          </div>
          <div className="p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F172A]">
              International Payments (USD)
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              {siteConfig.internationalPaymentMethods.join(" · ")}
            </p>
            <p className="text-xs text-[#475569]">
              Fixed written quote before any milestone begins.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
              Ready to build something clean and reliable?
            </h2>
            <p className="text-sm md:text-base text-[#475569] mt-2 leading-relaxed">
              Start with a quick, no-pressure chat about your website or app—starter sites begin at{" "}
              <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                {formatPrice(60, currency)}
              </span>{" "}
              with clear milestones.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <span>Start a Project</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>
            <a
              href={getWhatsAppHref(
                "Hi Daurix Solutions, I'd like to discuss a project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/portfolio"
              className="px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap shrink-0 min-h-[46px]"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
