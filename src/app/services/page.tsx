import React, { Suspense } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import ServicesClient from "./ServicesClient";
import { getServices } from "@/lib/data";
import { Metadata } from "next";
import { LeadMagnet } from "@/components/ui/LeadMagnet";

export const metadata: Metadata = {
  title: "Services",
  description: "Bespoke software development, SaaS engineering, and digital strategy. Discover how Daurix Solutions powers your growth through technical excellence.",
};

async function ServicesContent() {
  const services = await getServices();
  return <ServicesClient services={services} />;
}

export default function ServicesPage() {
  return (
    <div className="bg-brand-charcoal text-brand-offwhite">
      {/* Hero */}
      <Section className="text-center pt-24 md:pt-32">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat">
          Comprehensive Solutions for the <br />
          <span className="text-brand-blue">Digital Age.</span>
        </h1>
        <p className="text-brand-offwhite/60 text-lg max-w-2xl mx-auto">
          Our services are designed to power your growth and efficiency through
          technical excellence and strategic innovation.
        </p>
      </Section>

      <Suspense fallback={<div className="h-96 flex items-center justify-center text-brand-offwhite/20">Loading Expertise...</div>}>
        <ServicesContent />
      </Suspense>

      <Section>
        <LeadMagnet />
      </Section>

      <Section className="py-0">
        <div className="text-center py-20 border-t border-white/5">
           <h2 className="text-3xl font-bold mb-8 font-montserrat">Let&apos;s Discuss Your Specific Needs.</h2>
           <Button size="lg" className="px-12">Request a Consultation</Button>
        </div>
      </Section>
    </div>
  );
}
