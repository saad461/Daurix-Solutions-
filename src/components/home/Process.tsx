"use client";

import React, { useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const steps = [
  {
    index: "01",
    duration: "Week 01",
    title: "Discovery & Game Plan",
    description:
      "We discuss your business goals, target users, and budget so we can lock in a clear, practical build plan.",
    deliverables: [
      "Clear feature list with zero unnecessary bloat",
      "Fixed timeline and transparent price estimate",
      "Recommended hosting and tool setup",
    ],
    exitGate: "Agreed project scope & kickoff plan",
  },
  {
    index: "02",
    duration: "Week 02",
    title: "Design & Wireframes",
    description:
      "Clean layouts, typography, and mobile-first screens reviewed with you before full development begins.",
    deliverables: [
      "Interactive screen layouts for desktop and mobile",
      "Color palette, typography, and UI polish",
      "Early database and page structure setup",
    ],
    exitGate: "Approved design direction",
  },
  {
    index: "03",
    duration: "Weeks 03–04",
    title: "Build & Weekly Previews",
    description:
      "We build your site or app in fast weekly updates, sharing live preview links so you can test progress yourself.",
    deliverables: [
      "Live staging preview link updated every week",
      "Responsive pages, forms, accounts, or checkout",
      "Fast performance tuning for mobile and desktop",
    ],
    exitGate: "Working preview ready for review",
  },
  {
    index: "04",
    duration: "Week 05",
    title: "Testing & Polish",
    description:
      "Thorough checks across phones, tablets, and browsers—making sure forms, payments, and links work smoothly.",
    deliverables: [
      "Cross-device mobile & browser testing",
      "Payment, login, and contact form checks",
      "SEO basics, page titles, and fast loading polish",
    ],
    exitGate: "Tested & ready for launch",
  },
  {
    index: "05",
    duration: "Week 06",
    title: "Launch & Handover",
    description:
      "Smooth domain setup, live deployment, and a clear walkthrough so you own and manage everything with confidence.",
    deliverables: [
      "Custom domain, SSL, and live hosting launch",
      "Full source code & account ownership transfer",
      "Short walkthrough guide and launch support",
    ],
    exitGate: "Live launch & full code ownership",
  },
];

export const Process = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentStep = steps[activeIndex];

  function selectStep(nextIndex: number) {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      selectStep((idx + 1) % steps.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectStep(idx > 0 ? idx - 1 : steps.length - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectStep(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectStep(steps.length - 1);
    }
  }

  return (
    <Section className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
      <Reveal>
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold text-[#0F172A] mb-3">
            Step-by-Step Delivery
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#0F172A] mb-4">
            A simple 5-step path from idea to launch.
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Click through each stage to see how we take your project from our first chat to a fast, live website or app.
          </p>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            className="lg:col-span-5 border border-[#CBD5E1] rounded-2xl bg-white divide-y divide-[#E2E8F0] overflow-hidden shadow-[0_12px_28px_-16px_rgba(15,23,42,0.1)]"
            role="tablist"
            aria-label="5-step delivery timeline"
          >
            {steps.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={step.index}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "w-full p-5 md:p-6 text-left transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F172A]",
                    active
                      ? "bg-[#0F172A] text-white"
                      : "bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                  )}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={cn(
                        "font-mono tabular-nums text-xs font-semibold shrink-0",
                        active ? "text-[#E2E8F0]" : "text-[#0F172A]"
                      )}
                    >
                      {step.index}
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-base md:text-lg font-bold block truncate">
                        {step.title}
                      </span>
                      <span
                        className={cn(
                          "font-mono tabular-nums text-xs",
                          active ? "text-white/80" : "text-[#475569]"
                        )}
                      >
                        {step.duration}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    className={cn(
                      "shrink-0 transition-transform duration-150",
                      active ? "text-white translate-x-0.5" : "text-[#94A3B8]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-7 bg-white border border-[#CBD5E1] rounded-2xl p-8 md:p-10 flex flex-col justify-between gap-8 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.14)]"
          >
            <div key={currentStep.index} className="space-y-6 animate-panel-in">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                  <span className="text-[#0F172A] font-semibold">
                    Step {currentStep.index} of 0{steps.length}
                  </span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">/</span>
                  <span className="text-[#0F172A] font-medium">
                    {currentStep.duration}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#475569]">
                  {currentStep.exitGate}
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                {currentStep.title}
              </h3>

              <p className="text-[#475569] text-base leading-relaxed max-w-xl">
                {currentStep.description}
              </p>

              <div className="pt-2 space-y-3">
                <p className="text-xs font-semibold text-[#0F172A]">
                  What You Get
                </p>
                <ul className="space-y-2.5">
                  {currentStep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <Check
                        size={16}
                        className="text-[#0F172A] mt-0.5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev > 0 ? prev - 1 : steps.length - 1
                    )
                  }
                  className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] hover:text-[#475569] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Previous Step
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % steps.length)
                  }
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Next Step
                </button>
              </div>

              <Link
                href="/plan"
                className="text-xs font-semibold text-[#0F172A] hover:text-[#475569] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Estimate Your Project</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
