"use client";

import React from "react";
import { Link } from "next-view-transitions";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Motion";

const pillars = [
  {
    index: "01",
    title: "Built Clean from Day One",
    copy: "Modern, well-structured code that loads fast, works on every screen, and is easy to update as your business grows.",
  },
  {
    index: "02",
    title: "Predictable Monthly Costs",
    copy: "Lean hosting and trusted cloud tools with no bloated retainers or surprise server bills.",
  },
  {
    index: "03",
    title: "Direct Communication",
    copy: "You work directly with the person building your product—weekly demos, plain English or Urdu updates, and zero middlemen.",
  },
];

export const Intro = () => {
  return (
    <Section className="bg-white border-b border-[#CBD5E1]">
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[#0F172A]">
              How We Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
              Simple process, honest pricing, solid builds.
            </h2>
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#475569] transition-colors whitespace-nowrap"
            >
              <span>Learn more about Daurix</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 text-[#475569] text-base leading-relaxed">
            <p>
              Great software does not need confusing technical buzzwords. We listen to what your business actually needs, design a clean user experience, and build it step by step with weekly previews—serving founders in Pakistan and worldwide.
            </p>
            <p>
              Whether you are launching your first company website, opening an online store, or building a custom SaaS MVP, you get clear USD or PKR milestones, reliable delivery, and full ownership of your code.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pillars.map((pillar, idx) => (
          <Reveal key={pillar.index} delay={idx * 60}>
            <div className="h-full p-6 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F172A] hover:bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.2)]">
              <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] block mb-3">
                {pillar.index}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {pillar.copy}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
