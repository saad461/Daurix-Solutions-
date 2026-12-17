import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import ServicesClient from "./ServicesClient";
import { getServices } from "@/lib/data";
import { getServiceFaqs } from "@/lib/faq-data";
import { PROJECT_TYPES } from "@/lib/pricing";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata, getAbsoluteUrl } from "@/lib/seo";
import { LeadMagnet } from "@/components/ui/LeadMagnet";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design, Online Stores & App Services",
  description:
    "Business websites, online stores with COD, Safepay, PayFast, or Stripe, startup MVPs, and custom web apps for Pakistan and worldwide.",
  path: "/services",
});

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Web Design, Online Stores & Software Development",
  provider: {
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: getAbsoluteUrl("/"),
  },
  areaServed: ["Pakistan", "Worldwide"],
  url: getAbsoluteUrl("/services"),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Daurix Solutions Services",
    itemListElement: PROJECT_TYPES.map((item) => ({
      "@type": "Offer",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: item.basePrice,
        priceCurrency: "USD",
      },
      itemOffered: {
        "@type": "Service",
        name: item.label,
        description: item.description,
      },
    })),
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: getServiceFaqs("USD").map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

async function ServicesContent() {
  const services = await getServices();
  return <ServicesClient services={services} />;
}

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid print:hidden">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          What We Offer
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Websites and software built for real results.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          From your company’s first modern website to online stores and Version 1 web apps, we build clean products for clients in Pakistan and worldwide—quoted clearly in USD or PKR with 40 / 30 / 30 milestones and zero retainer lock-in.
        </p>
      </Section>

      <Suspense
        fallback={
          <div className="h-96 flex items-center justify-center text-[#475569] text-sm print:hidden">
            Loading services...
          </div>
        }
      >
        <div className="print:hidden">
          <ServicesContent />
        </div>
      </Suspense>

      <Section className="pt-12 bg-white print:p-0">
        <LeadMagnet />
      </Section>

      <Section className="pt-0 bg-white print:hidden">
        <div className="border-t border-[#CBD5E1] pt-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
              Have a website or app idea in mind?
            </h2>
            <p className="text-[#475569] text-sm mt-1">
              Tell us what you need and get a clear timeline and price range.
            </p>
          </div>
          <Link
            href="/contact"
            className="group px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <span>Book a Free Chat</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Section>
    </div>
  );
}
