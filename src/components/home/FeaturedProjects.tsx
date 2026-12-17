"use client";

import React from "react";
import { Section } from "@/components/layout/Section";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type Project } from "@/lib/data";
import { ImageCarousel } from "@/components/ui/ImageCarousel";

export const FeaturedProjects = ({ projects }: { projects: Project[] }) => {
  return (
    <Section className="bg-white border-b border-[#CBD5E1]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E2E8F0]">
        <div>
          <p className="text-xs font-semibold text-[#0F172A] mb-2">
            Selected Work
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
            Recent projects built for real clients.
          </h2>
        </div>

        <Link
          href="/portfolio"
          className="group text-sm font-semibold text-[#0F172A] hover:text-[#475569] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <span>View All Projects</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-150 group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          const cardImages = [
            project.featuredImage,
            ...project.images.filter((img) => img !== project.featuredImage),
          ];

          return (
            <article
              key={project.slug}
              className="bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.18)]"
            >
              <div>
                <div className="aspect-[16/10] border-b border-[#E2E8F0] bg-[#F1F5F9]">
                  <ImageCarousel
                    images={cardImages}
                    title={project.title}
                    href={`/portfolio/${project.slug}`}
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#0F172A]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#0F172A]">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="hover:text-[#475569] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-[#475569] text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {project.results[0] && (
                    <p className="text-xs font-semibold text-[#0F172A] pt-1">
                      {project.results[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E2E8F0] space-y-4">
                <p className="font-mono text-[11px] text-[#475569] truncate">
                  {project.techStack.join(" · ")}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#475569] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </Link>

                  {project.url ? (
                    <Link
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  ) : (
                    <span className="text-[11px] font-medium text-[#64748B] whitespace-nowrap shrink-0">
                      Link updating
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
};
