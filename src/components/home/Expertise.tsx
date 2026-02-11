"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Code, Rocket, Smartphone, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Code className="text-brand-blue" />,
    title: "Custom Software Development",
    description: "Tailored solutions built for your unique business logic and complex workflows."
  },
  {
    icon: <Rocket className="text-brand-blue" />,
    title: "SaaS Product Engineering",
    description: "From concept to launch, we build robust, multi-tenant, and scalable SaaS platforms."
  },
  {
    icon: <Smartphone className="text-brand-blue" />,
    title: "Web & Mobile Applications",
    description: "Intuitive and high-performance digital experiences for every screen and device."
  },
  {
    icon: <ShieldCheck className="text-brand-blue" />,
    title: "Security & FinTech Grade",
    description: "Enterprise-level security and reliability for data-sensitive applications."
  }
];

export const Expertise = () => {
  return (
    <Section id="expertise">
      <h2 className="text-4xl font-bold mb-16 text-center font-montserrat">Our Expertise.</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-2xl bg-brand-gray/30 border border-white/5 hover:border-brand-blue/30 transition-all group"
          >
            <div className="mb-6 p-3 bg-brand-blue/10 rounded-xl w-fit group-hover:bg-brand-blue/20 transition-colors">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{service.title}</h3>
            <p className="text-brand-offwhite/60 leading-relaxed text-sm">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
