"use client";

import React, { useState, useMemo } from "react";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight, ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { type Project } from "@/lib/data";
import { ImageCarousel } from "@/components/ui/ImageCarousel";

export default function PortfolioClient({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [projects, activeCategory, searchQuery]);

  const hasFilters = activeCategory !== "All" || searchQuery.trim().length > 0;

  const clearFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <Section className="py-12 md:py-16 bg-[#F1F5F9]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="overflow-x-auto">
          <div
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#CBD5E1] rounded-lg"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                    active
                      ? "bg-[#0F172A] text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keyword or tool..."
            aria-label="Search portfolio projects"
            className="w-full bg-white border border-[#CBD5E1] rounded-lg pl-9 pr-9 py-2.5 text-base sm:text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F172A] outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs text-[#475569]">
        <span className="font-mono tabular-nums" aria-live="polite">
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-semibold text-[#0F172A] hover:text-[#475569] underline underline-offset-4 cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="py-16 px-6 text-center border border-[#CBD5E1] rounded-2xl bg-white space-y-4">
          <p className="text-[#475569] text-sm">
            No projects matched your current search or category filter.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const cardImages = [
              project.featuredImage,
              ...project.images.filter((img) => img !== project.featuredImage),
            ];

            return (
              <article
                key={project.slug}
                className="h-full bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#0F172A] hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.18)]"
              >
                <div>
                  <div className="aspect-[16/10] border-b border-[#E2E8F0] bg-[#F1F5F9]">
                    <ImageCarousel
                      images={cardImages}
                      title={project.title}
                      interval={7000}
                      href={`/portfolio/${project.slug}`}
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#475569]">
                      <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0F172A]">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#0F172A]">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="hover:text-[#475569] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="text-[#475569] text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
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
      )}
    </Section>
  );
}
