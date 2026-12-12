import React from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Daurix Solutions handles contact inquiries and client information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36">
        <p className="text-xs font-semibold text-[#0F172A] mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-10 tracking-tight text-[#0F172A]">
          Privacy Policy
        </h1>

        <div className="max-w-3xl text-[#4B5362] space-y-8 text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Introduction
            </h2>
            <p>
              Welcome to {siteConfig.name}. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice or our practices, please contact us at {siteConfig.email}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              2. Information We Collect
            </h2>
            <p>
              We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our services, or otherwise when you contact us.
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Name and contact data (email address, phone number, company name).</li>
              <li>Project requirements and business context shared via our contact form or project planner.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              3. How We Use Your Information
            </h2>
            <p>
              We use information collected via our website to respond to project inquiries, prepare technical proposals, and improve our engineering services.
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>To evaluate and respond to your project inquiries.</li>
              <li>To send administrative or scheduling communications you request.</li>
              <li>To maintain security and reliability across our web properties.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              4. Sharing Your Information
            </h2>
            <p>
              We only share information with your consent, to comply with applicable laws, to deliver requested services, or to fulfill contractual obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#111318]">
              5. Contact Us
            </h2>
            <p>
              If you have questions about this notice, email us at {siteConfig.email}.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
}
