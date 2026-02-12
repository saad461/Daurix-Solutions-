"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type Project } from "@/lib/data";
import { motion } from "framer-motion";
import { ImageCarousel } from "@/components/ui/ImageCarousel";

export const FeaturedProjects = ({ projects }: { projects: Project[] }) => {
  return (
    <Section className="bg-brand-charcoal overflow-hidden">
      <div className="text-center mb-24">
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

      <div className="space-y-32">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={cn(
              "flex flex-col md:flex-row items-center gap-12 lg:gap-24 group",
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            )}
          >
            {/* Image Section */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square lg:aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 group-hover:border-brand-blue/30 transition-colors duration-500"
              >
                <ImageCarousel images={project.images} title={project.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-60 pointer-events-none" />
              </motion.div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 1 ? -20 : 20 }}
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
                <p className="text-brand-offwhite/60 mb-8 leading-relaxed text-lg font-light">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-brand-gray/30 border border-white/5 rounded-lg text-sm text-brand-offwhite/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-6">
                  <Link href={`/portfolio/${project.slug}`}>
                    <Button size="lg" className="group/btn">
                      View Case Study
                    </Button>
                  </Link>
                  <Link href={project.url} target="_blank">
                    <Button variant="outline" size="lg" className="border-white/10 text-white hover:border-brand-blue">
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
