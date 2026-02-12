"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { motion } from "framer-motion";
import {
  Cloud,
  Database,
  CreditCard,
  Cpu,
  Code2,
  Globe
} from "lucide-react";

const partners = [
  { name: "Vercel", description: "Edge Runtime & Deployment", icon: Cloud },
  { name: "Supabase", description: "Real-time Database & Auth", icon: Database },
  { name: "Stripe", description: "Financial Orchestration", icon: CreditCard },
  { name: "OpenAI", description: "Applied Intelligence & RAG", icon: Cpu },
  { name: "Next.js", description: "Full-stack Framework", icon: Code2 },
  { name: "AWS", description: "Cloud Infrastructure", icon: Globe },
];

export const Ecosystem = () => {
  return (
    <Section className="bg-gray-50 dark:bg-brand-gray/5 border-y border-gray-100 dark:border-white/5">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold font-montserrat leading-tight">
              Built on a <br />
              <span className="text-brand-blue">World-Class Stack.</span>
            </h2>
            <p className="text-gray-500 dark:text-brand-offwhite/60 mt-8 text-lg leading-relaxed max-w-xl">
              We don&apos;t just build custom software; we architect ecosystems using the
              same technologies that power the world&apos;s most innovative tech giants.
              Enterprise-grade reliability is our baseline.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-4 pt-4">
            {["SOC2 Ready", "HIPAA Compliant", "99.9% Uptime", "Global Edge"].map((label) => (
              <span key={label} className="px-4 py-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-xs font-mono uppercase tracking-widest text-brand-blue font-bold">
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-4">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[32px] hover:border-brand-blue transition-colors group"
            >
              <div className="w-12 h-12 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                <partner.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
              <p className="text-gray-400 text-xs uppercase tracking-widest leading-relaxed">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
