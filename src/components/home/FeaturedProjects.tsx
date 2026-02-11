"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type Project } from "@/lib/data";

export const FeaturedProjects = ({ projects }: { projects: Project[] }) => {
  return (
    <Section className="px-0 py-0 overflow-hidden">
      <h2 className="text-4xl font-bold mb-0 pt-20 text-center font-montserrat px-6">Featured Work.</h2>
      <div className="mt-16">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={cn(
              "flex flex-col md:flex-row items-stretch min-h-[600px] border-b border-white/5",
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            )}
          >
            <div className="w-full md:w-1/2 relative min-h-[400px]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-brand-charcoal/20 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-brand-charcoal">
              <span className="text-brand-blue font-bold tracking-widest text-sm mb-4 uppercase">Featured Project</span>
              <h3 className="text-4xl font-bold mb-4 font-montserrat">{project.title}</h3>
              <p className="text-brand-offwhite/60 mb-10 leading-relaxed max-w-md">
                {project.description}
              </p>
              <div className="flex gap-4">
                <Link href="/portfolio">
                  <Button variant="outline" size="md">View Case Study</Button>
                </Link>
                <Link href={project.url} target="_blank">
                  <Button variant="ghost" size="md">Visit Site <ArrowRight size={16} /></Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
