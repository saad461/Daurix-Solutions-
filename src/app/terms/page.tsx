import React from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing access to and use of the Daurix Solutions website and services.",
};

export default function TermsPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36">
        <p className="text-xs font-semibold text-[#0F172A] mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 tracking-tight text-[#0F172A]">
          Terms of Service
        </h1>

        <div className="max-w-3xl text-[#4B5362] space-y-8 text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Agreement to Terms
            </h2>
            <p>
              These Terms of Service constitute a legally binding agreement between you and {siteConfig.name} governing your access to and use of this website and related consulting services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              2. Intellectual Property Rights
            </h2>
            <p>
              Unless otherwise indicated or governed by a separate Master Services Agreement, the website content, codebase, and trademarks displayed on this site are proprietary to Daurix Solutions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              3. User Representations
            </h2>
            <p>
              By submitting inquiries through this website, you represent that the contact details and project information provided are accurate and submitted with authorization.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              4. Prohibited Activities
            </h2>
            <p>
              You may not access or use the website for unauthorized scraping, automated load testing, or unlawful purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              5. Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of Daurix Solutions&apos; operating jurisdiction.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              6. Contact Us
            </h2>
            <p>
              To resolve a complaint or request further information regarding these Terms, contact {siteConfig.email}.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
}
