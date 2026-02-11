"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type Project } from "@/lib/data";

const categories = ["All", "SaaS", "E-commerce", "Health-Tech", "Ed-Tech", "Non-Profit"];

export default function PortfolioClient({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <>
      <Section className="py-0">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition-all text-sm font-medium ${
                activeCategory === cat
                  ? "bg-brand-blue border-brand-blue text-white"
                  : "border-white/10 text-brand-offwhite/60 hover:border-white/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-brand-gray/20 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-blue/30 transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/40 group-hover:bg-brand-charcoal/20 transition-colors" />
                </div>
                <div className="p-8">
                  <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-3 font-montserrat">{project.title}</h3>
                  <p className="text-brand-offwhite/60 text-sm leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <Link href={project.url} target="_blank" className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm group/link">
                    View Project <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>
    </>
  );
}
