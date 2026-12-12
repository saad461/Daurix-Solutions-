"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How do payments and milestones work?",
    answer:
      "We keep billing simple and low-risk: typically 40% to kick off, 30% when you approve the working preview, and the final 30% once your website or app goes live.",
  },
  {
    question: "Do I own 100% of my website, domain, and code?",
    answer:
      "Yes, always. Your domain, hosting account, and full source code are set up under your ownership. You are never locked into monthly agency retainers.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A starter business website usually launches in 1–2 weeks. Online stores take 2–4 weeks, and custom Version 1 web apps or MVPs typically launch in 3–6 weeks.",
  },
  {
    question: "What happens if I need updates or help after launch?",
    answer:
      "Every launch includes 14 days of free bug-fix support and a short walkthrough. After that, you can manage content yourself or reach out anytime for new features.",
  },
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#0F172A] mb-2">
          Common Questions
        </p>
        <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
          Answers before we get started.
        </h2>
      </div>

      <div className="border border-[#CBD5E1] rounded-2xl bg-white divide-y divide-[#E2E8F0] overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <span className="font-display text-base md:text-lg font-bold text-[#0F172A]">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "shrink-0 text-[#475569] transition-transform duration-200",
                    isOpen && "rotate-180 text-[#0F172A]"
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm md:text-base text-[#475569] leading-relaxed animate-panel-in">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
