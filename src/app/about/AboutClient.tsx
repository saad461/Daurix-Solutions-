"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";
import { Section } from "@/components/layout/Section";
import { ArrowRight, Compass } from "lucide-react";
import { Reveal } from "@/components/ui/Motion";
import aboutAtelierImg from "@/assets/images/about_architecture_atelier_1796982877412.jpg";

const steps = [
  {
    index: "01",
    title: "Chat",
    description:
      "We learn about your business goals, audience, and budget in plain English.",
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
          We are a hands-on web design and software studio helping founders, startups, and small businesses launch fast, reliable digital products.
        </p>
      </Section>

      <Section className="py-14 md:py-20 border-b border-[#CBD5E1] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
              Why We Started Daurix
            </h2>
            <div className="space-y-5 text-[#475569] text-base leading-relaxed">
              <p>
                Too many businesses get stuck between expensive big agencies that charge $50k+ and slow freelancers who deliver messy templates. Daurix Solutions was created to offer something better: clean, modern engineering at honest prices.
              </p>
              <p>
                Because you work directly with the builder from day one, nothing gets lost in translation. You see real progress every week and launch with software you actually understand and own.
              </p>
              <p>
                So far, we have shipped live websites, online stores, health calculators, and AI learning tools—and we bring that same focus and speed to every new client.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-6">
            <div className="group aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] shadow-[0_20px_44px_-20px_rgba(15,23,42,0.16)]">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#475569]">
                  <Compass size={28} className="mb-3 opacity-60" />
                  <p className="font-display font-semibold text-[#0F172A]">
                    Daurix Architecture Atelier
                  </p>
                </div>
              ) : (
                <img
                  src={aboutAtelierImg.src}
                  alt="Technical architect sketching system blueprints beside a laptop on a travertine desk"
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

      <Section className="bg-white border-t border-[#CBD5E1]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
              Ready to build something clean and reliable?
            </h2>
            <p className="text-sm md:text-base text-[#475569] mt-2 leading-relaxed">
              Start with a quick, no-pressure chat about your website or app—starter sites begin at $60 with clear milestones.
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
