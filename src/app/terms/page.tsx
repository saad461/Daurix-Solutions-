import React from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing use of the Daurix Solutions website, indicative project estimates, milestones, and client ownership.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36">
        <p className="text-xs font-semibold text-[#0F172A] mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3 tracking-tight text-[#0F172A]">
          Terms of Service
        </h1>
        <p className="text-xs font-mono text-[#475569] mb-10">
          Last updated: December 16, 2026
        </p>

        <div className="max-w-3xl text-[#475569] space-y-8 text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Agreement to Terms
            </h2>
            <p>
              These Terms of Service govern your access to and use of the {siteConfig.name} website, Project Budget Planner, Project Advisor, and related services. By using this site, you agree to these terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2. Estimates, Quotes &amp; Milestones
            </h2>
            <p>
              Price ranges, PKR conversions, and timelines shown in our Project Budget Planner, Project Advisor, or service pages are indicative, non-binding estimates intended for planning only. Final scope, currency, fixed pricing, delivery dates, and milestone billing (typically 40% to start, 30% on preview approval, and 30% on launch) are confirmed in a written agreement before work begins.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              3. Intellectual Property &amp; Client Ownership
            </h2>
            <p>
              This website&apos;s own copy, branding, and codebase belong to {siteConfig.name}. For client engagements, once agreed milestone payments are completed, full ownership of the delivered custom code, site content, and accounts set up in your name belongs to you—excluding any underlying open-source libraries or third-party platforms licensed under their own terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              4. User Representations &amp; Acceptable Use
            </h2>
            <p>
              By submitting an inquiry, you confirm that the contact details and project information provided are accurate. You may not use this website for automated spam, scraping, load testing, or unlawful activity.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              5. Governing Law
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of Pakistan, without regard to conflict-of-law principles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              6. Contact Us
            </h2>
            <p>
              For questions or requests regarding these Terms, contact {siteConfig.email}.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
}
