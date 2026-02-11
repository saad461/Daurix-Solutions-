"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Search, Lightbulb, Code2, ShieldCheck, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: <Search className="text-brand-blue" />,
    title: "Discovery",
    description: "Deep dive into your business logic, user needs, and market landscape."
  },
  {
    icon: <Lightbulb className="text-brand-blue" />,
    title: "Strategy",
    description: "Architecting a roadmap focused on scalability, security, and ROI."
  },
  {
    icon: <Code2 className="text-brand-blue" />,
    title: "Development",
    description: "Agile execution using the latest tech stacks and best practices."
  },
  {
    icon: <ShieldCheck className="text-brand-blue" />,
    title: "QA & Deployment",
    description: "Rigorous testing and seamless deployment to cloud environments."
  },
  {
    icon: <HeartHandshake className="text-brand-blue" />,
    title: "Support",
    description: "Continuous monitoring and evolution of your digital product."
  }
];

const values = [
  {
    title: "Client-Centric",
    description: "We don't just build for you; we build with you, aligning every line of code with your business goals."
  },
  {
    title: "Excellence in Execution",
    description: "Our standards are high. We focus on performance, security, and maintainable architecture."
  },
  {
    title: "Continuous Learning",
    description: "In a fast-paced tech world, we stay ahead of the curve to bring you the most innovative solutions."
  }
];

export default function AboutClient() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <Section className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6 font-montserrat"
        >
          Innovation, Expertise, <span className="text-brand-blue">Partnership.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-brand-offwhite/60 text-lg max-w-2xl mx-auto"
        >
          Meet the driving force behind Daurix Solutions and our commitment to
          redefining digital boundaries.
        </motion.p>
      </Section>

      {/* Story */}
      <Section className="bg-brand-gray/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-montserrat">Our Journey & Philosophy.</h2>
            <div className="space-y-6 text-brand-offwhite/70 leading-relaxed text-lg">
              <p>
                Founded on the principle of technical excellence, Daurix Solutions began as a
                boutique team of architects and engineers passionate about solving complex
                business problems through elegant code.
              </p>
              <p>
                We saw a gap in the market where companies had to choose between speed and
                quality. We decided that our clients shouldn&apos;t have to compromise. Our
                philosophy centers on building high-performance, secure, and scalable
                applications that serve as the backbone for high-growth startups and enterprises.
              </p>
              <p>
                Today, we continue to push the envelope of what&apos;s possible, integrating AI
                and cutting-edge cloud architectures into everything we build.
              </p>
            </div>
          </div>
          <div className="relative aspect-square bg-gradient-to-br from-brand-blue/20 to-transparent rounded-3xl overflow-hidden border border-white/5">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1/2 h-1/2 bg-brand-blue/10 blur-[80px] rounded-full animate-pulse" />
                <span className="text-brand-blue font-bold text-9xl opacity-20 select-none">D</span>
             </div>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section>
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat">Our Proven Approach.</h2>
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-charcoal p-8 rounded-2xl border border-white/5 text-center flex flex-col items-center group hover:border-brand-blue/30 transition-all"
              >
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-brand-offwhite/60 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-brand-gray/20">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat">Our Core Values.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-brand-blue font-montserrat">{value.title}</h3>
              <p className="text-brand-offwhite/60 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}
