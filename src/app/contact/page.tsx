import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { buildPageMetadata } from "@/lib/seo";
import ContactClient from "./ContactClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Start a Project",
  description:
    "Message Daurix Solutions on WhatsApp or email to discuss your website, online store, or web app. Serving Pakistan and worldwide in English & Urdu.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          Get in Touch
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Let&apos;s talk about your project.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          Share what you want to build, your rough timeline, or any questions you have. We serve Pakistan and worldwide in English or Urdu and reply within one business day.
        </p>
      </Section>

      <Suspense
        fallback={
          <Section className="py-12 md:py-16 bg-[#F1F5F9]">
            <div className="h-[520px] rounded-2xl border border-[#CBD5E1] bg-white flex items-center justify-center text-sm text-[#475569]">
              Loading contact form...
            </div>
          </Section>
        }
      >
        <ContactClient />
      </Suspense>
    </div>
  );
}
