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
    <Section id="expertise" className="relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-montserrat">Our Expertise.</h2>
        <div className="w-20 h-1 bg-brand-blue mx-auto mt-6" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="p-8 rounded-[32px] bg-brand-gray/20 border border-white/5 hover:border-brand-blue/30 transition-all group glow-card"
          >
            <div className="mb-8 p-4 bg-brand-blue/10 rounded-2xl w-fit group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
              {React.cloneElement(service.icon as React.ReactElement<React.ComponentProps<"svg">>, {
                className: "group-hover:text-white transition-colors",
                // @ts-expect-error - lucide icons support size prop
                size: 28
              })}
            </div>
            <h3 className="text-xl font-bold mb-4 font-montserrat group-hover:text-brand-blue transition-colors">
              {service.title}
            </h3>
            <p className="text-brand-offwhite/60 leading-relaxed text-sm font-light">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
