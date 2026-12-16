import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";

export default function NotFound() {
  return (
    <Section className="pt-32 md:pt-40 pb-24 bg-white bg-arch-grid min-h-[70vh] flex items-center">
      <div className="max-w-xl space-y-6">
        <p className="font-mono tabular-nums text-xs font-semibold text-[#475569]">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-[#475569] text-base leading-relaxed">
          The link may have moved or been typed incorrectly. Head back to the home page or browse our recent portfolio projects.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/"
            className="group px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[46px]"
          >
            <span>Back to Home</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/portfolio"
            className="px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center whitespace-nowrap min-h-[46px]"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </Section>
  );
}
