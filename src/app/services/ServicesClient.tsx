"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChevronDown, Code, Server, Smartphone, Globe, Layout, Database, Cpu, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Service as ServiceType } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  "Custom Software Development": <Code />,
  "SaaS Product Engineering": <Server />,
  "Web & Mobile Application Development": <Smartphone />,
  "Digital Strategy & Consulting": <Globe />,
};

const techStack = [
  { name: "React", icon: <Layout className="text-[#61DAFB]" /> },
  { name: "Next.js", icon: <Globe className="text-white" /> },
  { name: "Node.js", icon: <Code className="text-[#339933]" /> },
  { name: "Python", icon: <Cpu className="text-[#3776AB]" /> },
  { name: "PostgreSQL", icon: <Database className="text-[#4169E1]" /> },
  { name: "Supabase", icon: <Database className="text-[#3ECF8E]" /> },
  { name: "AWS", icon: <Cloud className="text-[#FF9900]" /> },
  { name: "Vercel", icon: <Globe className="text-white" /> },
];

export default function ServicesClient({ services }: { services: ServiceType[] }) {
  const [openService, setOpenService] = useState<string | null>(services[0]?.title || null);

  return (
    <>
      {/* Detailed Services */}
      <Section className="py-0">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat">What We Do Best.</h2>
        <div className="max-w-4xl mx-auto space-y-4">
          {services.map((service) => (
            <div
              key={service.title}
              className={cn(
                "border rounded-2xl transition-all duration-300",
                openService === service.title ? "bg-brand-gray/30 border-brand-blue/30" : "bg-brand-gray/10 border-white/5"
              )}
            >
              <button
                onClick={() => setOpenService(openService === service.title ? null : service.title)}
                className="w-full flex items-center justify-between p-8 text-left"
              >
                <div className="flex items-center gap-6">
                  <div className={cn(
                    "p-3 rounded-xl transition-colors",
                    openService === service.title ? "bg-brand-blue/20 text-brand-blue" : "bg-white/5 text-white/40"
                  )}>
                    {iconMap[service.title] || <Code />}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-montserrat">{service.title}</h3>
                </div>
                <ChevronDown className={cn("transition-transform duration-300", openService === service.title ? "rotate-180 text-brand-blue" : "text-white/20")} />
              </button>

              <AnimatePresence>
                {openService === service.title && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-0 ml-[72px]">
                      <p className="text-brand-offwhite/60 text-lg mb-8 leading-relaxed max-w-2xl">
                        {service.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 text-brand-offwhite/80 font-medium">
                            <div className="w-1.5 h-1.5 bg-brand-blue rounded-full" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Section>

      {/* Tech Stack */}
      <Section>
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat">Our Preferred Technologies.</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col items-center p-8 bg-brand-gray/10 border border-white/5 rounded-2xl hover:bg-brand-gray/20 transition-all"
            >
              <div className="text-4xl mb-4 opacity-80">{tech.icon}</div>
              <span className="text-brand-offwhite font-bold">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
