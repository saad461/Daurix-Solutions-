"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { getServiceFaqs } from "@/lib/faq-data";
import { cn } from "@/lib/utils";

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { currency } = useCurrency();
  const faqs = getServiceFaqs(currency);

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
