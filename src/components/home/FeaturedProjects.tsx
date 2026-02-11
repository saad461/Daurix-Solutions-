"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type Project } from "@/lib/data";

import { motion } from "framer-motion";

export const FeaturedProjects = ({ projects }: { projects: Project[] }) => {
  return (
    <Section className="px-0 py-0 overflow-hidden bg-brand-charcoal">
      <div className="px-6 pt-24 pb-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold font-montserrat"
        >
          Featured <span className="text-brand-blue">Projects.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-brand-offwhite/40 mt-4 max-w-xl mx-auto"
        >
          A selection of our latest work, ranging from complex SaaS platforms
          to high-performance e-commerce experiences.
        </motion.p>
      </div>

      <div className="mt-12">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={cn(
              "flex flex-col md:flex-row items-stretch min-h-[70vh] border-t border-white/5 group",
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            )}
          >
            <div className="w-full md:w-1/2 relative min-h-[400px] overflow-hidden">
              <motion.div
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                className="h-full w-full"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
              <div className="absolute inset-0 bg-brand-charcoal/40 group-hover:bg-brand-charcoal/10 transition-colors duration-500" />
            </div>
            <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-brand-charcoal relative z-10">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 1 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-brand-blue font-bold tracking-[0.2em] text-xs mb-6 block uppercase">
                  {project.category} / 0{index + 1}
                </span>
                <h3 className="text-4xl md:text-6xl font-bold mb-8 font-montserrat tracking-tight">
                  {project.title}
                </h3>
                <p className="text-brand-offwhite/60 mb-12 leading-relaxed max-w-md text-lg font-light">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-6">
                  <Link href={`/portfolio/${project.slug}`}>
                    <Button size="md" className="group/btn">
                      View Case Study
                    </Button>
                  </Link>
                  <Link href={project.url} target="_blank">
                    <Button variant="outline" size="md" className="border-white/10 text-white hover:border-brand-blue">
                      Explore Live <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
