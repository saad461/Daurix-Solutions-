"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Section } from "@/components/layout/Section";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Section className="pt-32 md:pt-40 pb-24 bg-white bg-arch-grid min-h-[70vh] flex items-center">
      <div className="max-w-xl space-y-6">
        <p className="font-mono text-xs font-semibold text-[#475569]">
          Something Went Wrong
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
          This page hit an unexpected error.
        </h1>
        <p className="text-[#475569] text-base leading-relaxed">
          Try reloading the page below. If it keeps happening, please reach out on our Contact page and we will fix it right away.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[46px] cursor-pointer"
          >
            <RotateCcw size={15} />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center whitespace-nowrap min-h-[46px]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </Section>
  );
}
