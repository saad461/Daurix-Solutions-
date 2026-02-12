"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { motion } from "framer-motion";
import {
  Search,
  Layers,
  Code2,
  ShieldCheck,
  Rocket
} from "lucide-react";

const steps = [
  {
    title: "Discovery & Strategy",
    description: "Deep dive into your business logic, user personas, and technical requirements to define a high-impact roadmap.",
    icon: Search,
    duration: "Week 1-2"
  },
  {
    title: "Architecture & UI Design",
    description: "Designing scalable systems and high-fidelity interfaces that balance aesthetic luxury with technical efficiency.",
    icon: Layers,
    duration: "Week 2-3"
  },
  {
    title: "High-Velocity Development",
    description: "Building with Next.js & Supabase in 2-week sprints, ensuring continuous delivery and real-time feedback.",
    icon: Code2,
    duration: "Week 4-8"
  },
  {
    title: "Rigorous QA & Audit",
    description: "Security auditing, performance optimization, and cross-device validation to ensure bank-grade reliability.",
    icon: ShieldCheck,
    duration: "Week 9"
  },
  {
    title: "Production Launch",
    description: "Global deployment with Vercel Edge network and post-launch strategic monitoring for growth.",
    icon: Rocket,
    duration: "Week 10"
  }
];

export const Process = () => {
  return (
    <Section className="bg-white dark:bg-brand-charcoal overflow-hidden">
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold font-montserrat"
        >
          High-Velocity <span className="text-brand-blue">Execution.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 dark:text-brand-offwhite/40 mt-4 max-w-xl mx-auto"
        >
          Our 10-week sprint model ensures your vision reaches production with
          unmatched speed and uncompromising quality.
        </motion.p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-0 bottom-0 left-[2.25rem] md:left-1/2 w-px bg-gradient-to-b from-brand-blue via-brand-blue/30 to-transparent md:-translate-x-1/2" />

        <div className="space-y-24 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 w-full md:text-right md:pr-12 group">
                <div className={`${index % 2 === 1 ? "md:text-left md:pl-12 md:pr-0" : ""}`}>
                  <span className="text-brand-blue font-mono text-sm tracking-widest">{step.duration}</span>
                  <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-brand-blue transition-colors">{step.title}</h3>
                  <p className="text-gray-500 dark:text-brand-offwhite/60 leading-relaxed max-w-md ml-auto mr-0 md:mr-0 md:ml-0">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex-shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-charcoal dark:bg-white border-2 border-brand-blue rounded-full flex items-center justify-center text-brand-blue shadow-[0_0_20px_rgba(0,122,255,0.2)]">
                  <step.icon size={24} className="md:w-8 md:h-8" />
                </div>
              </div>

              <div className="flex-1 w-full hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
