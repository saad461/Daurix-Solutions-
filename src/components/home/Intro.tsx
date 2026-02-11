"use client";

import React from "react";
import { Section } from "@/components/layout/Section";

import { motion } from "framer-motion";

export const Intro = () => {
  return (
    <Section className="bg-brand-gray/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-blue/20 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-blue/20 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-10 font-montserrat tracking-tight leading-[1.1]">
            Beyond Syntax: We Architect <br />
            <span className="text-brand-blue">Strategic Success.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 text-left">
            <p className="text-lg md:text-xl text-brand-offwhite/70 leading-relaxed font-light">
              At Daurix Solutions, we believe that great software isn&apos;t just about
              writing lines of code—it&apos;s about deep strategic alignment with your
              business goals. We bridge the gap between complex engineering and
              market-ready products.
            </p>
            <p className="text-lg md:text-xl text-brand-offwhite/70 leading-relaxed font-light">
              We combine elite technical talent with a consulting-first mindset,
              ensuring every solution we deliver is scalable, secure, and
              purpose-built to dominate your industry.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
