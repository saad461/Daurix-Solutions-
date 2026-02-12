"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const CTA = () => {
  return (
    <Section className="bg-brand-blue/5 border-t border-b border-brand-blue/10">
      <div className="text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-montserrat">
          Ready to Build Something <br />
          <span className="text-brand-blue">Remarkable?</span>
        </h2>
        <p className="text-lg md:text-xl text-brand-offwhite/60 max-w-2xl mx-auto mb-12">
          Let&apos;s discuss how we can help you architect your next digital success story.
          Free consultations available.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button size="lg" className="px-12 w-full sm:w-auto">Get a Free Consultation</Button>
          </Link>
          <Link href="/plan">
            <Button size="lg" variant="secondary" className="px-12 w-full sm:w-auto">
              Plan Your Project
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};
