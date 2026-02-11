"use client";

import React from "react";
import { Section } from "@/components/layout/Section";

export const Intro = () => {
  return (
    <Section className="bg-brand-gray/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 font-montserrat">
          Beyond Code: Your Partner in <br />
          <span className="text-brand-blue">Digital Transformation.</span>
        </h2>
        <p className="text-lg md:text-xl text-brand-offwhite/60 leading-relaxed">
          At Daurix Solutions, we believe that great software isn't just about syntax—it's about
          strategic alignment. We combine deep technical prowess with a thorough understanding
          of business logic to deliver solutions that don't just work, but scale and thrive
          in competitive markets.
        </p>
      </div>
    </Section>
  );
};
