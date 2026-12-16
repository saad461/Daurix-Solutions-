import React from "react";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { ImageCarousel } from "@/components/ui/ImageCarousel";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Case Study`,
      description: project.description,
      images: [
        {
          url: project.featuredImage,
          alt: `${project.title} screenshot`,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length] || allProjects[0];

  const cardImages = [
    project.featuredImage,
    ...project.images.filter((img) => img !== project.featuredImage),
  ];

  const categoryLower = project.category.toLowerCase();
  const mappedType = categoryLower.includes("commerce")
    ? "ecommerce"
    : categoryLower.includes("saas") || categoryLower.includes("erp")
      ? "mvp"
      : categoryLower.includes("ai") || categoryLower.includes("health")
        ? "custom"
        : "website";

  const similarBuildParams = new URLSearchParams({
    source: "project",
    type: mappedType,
    scope: `Similar to ${project.title} (${project.category})`,
  });

  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36 pb-14 border-b border-[#CBD5E1] bg-white bg-arch-grid">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-10"
        >
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/portfolio"
            className="hover:text-[#0F172A] transition-colors"
          >
            Portfolio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#0F172A]">{project.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 animate-enter-up">
            <div className="flex items-center gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#0F172A]">Case Study</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              {project.title}
            </h1>

            <p className="text-[#475569] text-base md:text-lg leading-relaxed max-w-xl">
              {project.description}
            </p>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <h2 className="text-xs font-semibold text-[#475569] mb-2">
                Tools &amp; Stack Used
              </h2>
              <p className="font-mono text-xs text-[#0F172A] leading-relaxed">
                {project.techStack.join("  ·  ")}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
              >
                <span>Visit Live Project</span>
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href={`/contact?${similarBuildParams.toString()}`}
                className="px-6 py-3 text-sm font-semibold text-[#0F172A] border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center whitespace-nowrap shrink-0 min-h-[46px]"
              >
                Request Similar Build
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-6 animate-enter-up"
            style={{ animationDelay: "120ms" }}
          >
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.18)]">
              <ImageCarousel images={cardImages} title={project.title} priority />
            </div>
            <p className="text-xs text-[#475569] mt-3">
              Tap or swipe screenshots, or open full size.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-[#F1F5F9]">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#CBD5E1] rounded-2xl bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] overflow-hidden shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]">
          <div className="p-8 space-y-4">
            <span className="font-mono text-xs font-semibold text-[#0F172A] block">
              01
            </span>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              The Problem
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="p-8 space-y-4">
            <span className="font-mono text-xs font-semibold text-[#0F172A] block">
              02
            </span>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              How We Built It
            </h2>
            <ul className="space-y-3">
              {project.architecture.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[#475569] leading-relaxed pb-2.5 border-b border-[#E2E8F0] last:border-b-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 space-y-4 bg-[#1E293B] text-white">
            <span className="font-mono text-xs font-semibold text-[#E2E8F0] block">
              03
            </span>
            <h2 className="font-display text-xl font-bold text-white">
              Results
            </h2>
            <ul className="space-y-3">
              {project.results.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/95 font-medium leading-relaxed"
                >
                  <Check size={16} className="text-[#E2E8F0] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-10 bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#475569] mb-1">
                Next Project · {nextProject.category}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#0F172A]">
                {nextProject.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/portfolio"
                className="px-4 py-2.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg transition-colors"
              >
                All Projects
              </Link>
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="group px-5 py-2.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <span>View {nextProject.title}</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}
