import React from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Daurix Solutions handles contact inquiries, launch checklist emails, local browser preferences, and external messaging.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36">
        <p className="text-xs font-semibold text-[#0F172A] mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3 tracking-tight text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#475569] mb-10">
          Last updated: December 16, 2026
        </p>

        <div className="max-w-3xl text-[#475569] space-y-8 text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Introduction
            </h2>
            <p>
              Welcome to {siteConfig.name}. We are committed to protecting your personal information and your right to privacy. If you have any questions about this notice or our practices, please contact us at {siteConfig.email}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2. Information You Provide
            </h2>
            <p>
              We collect personal information only when you voluntarily share it with us via our contact form, launch checklist form, email, or WhatsApp:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Name and contact details (email address, phone/WhatsApp number, and optional company name).</li>
              <li>Project details, scope notes, and business context you choose to include in your inquiry.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              3. Browser-Saved Drafts &amp; Preferences
            </h2>
            <p>
              To make the site convenient without requiring an account, we store small preferences and drafts locally in your browser using <span className="font-mono text-sm">localStorage</span> and <span className="font-mono text-sm">sessionStorage</span>—such as your chosen currency (USD or PKR), contact form draft, launch checklist progress, planner selections, and current Project Advisor chat session. This data stays on your device and is not sent to us unless you submit a form or start a WhatsApp message. You can clear it anytime through your browser settings or the site&apos;s reset controls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              4. How We Use Your Information
            </h2>
            <p>
              We use the information you submit solely to reply to your inquiry, prepare written project quotes, deliver requested services, and protect our forms against spam and abuse. We do not sell your personal information or add you to third-party marketing lists.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              5. Email Delivery &amp; External Services
            </h2>
            <p>
              When you submit our contact or launch checklist form, your submission is routed through <span className="font-medium text-[#0F172A]">Resend</span> strictly to deliver the notification to our studio inbox. If you choose to click a <span className="font-medium text-[#0F172A]">WhatsApp</span> button, you leave our site and communicate directly through WhatsApp under its own privacy policy. We do not send Project Advisor messages to third-party AI APIs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              6. Data Retention &amp; Contact
            </h2>
            <p>
              We keep inquiry emails only as long as needed to communicate about your project or meet basic business record-keeping obligations. To request deletion or an update to information you sent us, email {siteConfig.email}.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
}
