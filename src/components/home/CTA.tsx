"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const CTA = () => {
  return (
    <Section className="bg-brand-charcoal">
      <div className="bg-brand-blue/10 p-12 md:p-24 rounded-[40px] text-center border border-brand-blue/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 blur-[100px] rounded-full" />
        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-montserrat tracking-tight text-white">Ready to Architect Your <br /><span className="text-brand-blue">Vision?</span></h2>
        <p className="text-brand-offwhite/60 text-lg mb-12 max-w-2xl mx-auto font-light">
          Let&apos;s discuss how we can help you architect your next digital success story.
          Free consultations available.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Link href="/contact">
            <Button size="lg" className="px-12 w-full sm:w-auto">Get a Free Consultation</Button>
          </Link>
          <Link href="/plan">
            <Button size="lg" variant="outline" className="px-12 w-full sm:w-auto bg-white/5 backdrop-blur-sm border-white/10 text-white hover:border-brand-blue transition-colors">
              Plan Your Project
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};
