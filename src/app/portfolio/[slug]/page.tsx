import React from "react";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata, getAbsoluteUrl } from "@/lib/seo";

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

  return buildPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.description,
    path: `/portfolio/${project.slug}`,
    ogTitle: `${project.title} | Case Study — ${siteConfig.name}`,
    ogType: "article",
    images: [
      {
        url: project.featuredImage,
        alt: `${project.title} screenshot`,
      },
    ],
  });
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
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const prevProject =
    allProjects[(safeIndex - 1 + allProjects.length) % allProjects.length] ||
    allProjects[0];
  const nextProject =
    allProjects[(safeIndex + 1) % allProjects.length] || allProjects[0];

  const liveUrl = project.url || "";
  let liveHost = "Visit Live Site";
  if (liveUrl) {
    try {
      liveHost = new URL(liveUrl).hostname.replace(/^www\./, "");
    } catch {
      liveHost = "Visit Live Site";
    }
  }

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

  const pageUrl = getAbsoluteUrl(`/portfolio/${project.slug}`);
  const caseStudySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: getAbsoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: getAbsoluteUrl("/portfolio") },
          { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        headline: `${project.title} — ${project.category} Case Study`,
        description: project.description,
        url: pageUrl,
        image: getAbsoluteUrl(project.featuredImage),
        genre: project.category,
        keywords: project.techStack.join(", "),
        creator: {
          "@type": "Organization",
          name: siteConfig.name,
          url: getAbsoluteUrl("/"),
        },
      },
    ],
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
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
              {liveUrl ? (
                <Link
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight size={16} />
                </Link>
              ) : (
                <Link
                  href={`/contact?${similarBuildParams.toString()}`}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <span>Request Similar Build</span>
                  <ArrowRight size={16} />
                </Link>
              )}

              {liveUrl ? (
                <Link
                  href={`/contact?${similarBuildParams.toString()}`}
                  className="px-6 py-3 text-sm font-semibold text-[#0F172A] border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  Request Similar Build
                </Link>
              ) : (
                <Link
                  href={`/plan?type=${mappedType}`}
                  className="px-6 py-3 text-sm font-semibold text-[#0F172A] border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] rounded-lg transition-colors inline-flex items-center whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  Estimate Similar Cost
                </Link>
              )}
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

        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#CBD5E1] rounded-2xl bg-white overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
          <div className="p-5 md:p-6 border-r border-b lg:border-b-0 border-[#E2E8F0]">
            <dt className="text-xs font-semibold text-[#475569] mb-1.5">
              Category
            </dt>
            <dd className="font-display text-sm md:text-base font-bold text-[#0F172A]">
              {project.category}
            </dd>
          </div>

          <div className="p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            <dt className="text-xs font-semibold text-[#475569] mb-1.5">
              Primary Stack
            </dt>
            <dd className="font-mono text-xs md:text-[13px] font-medium text-[#0F172A] leading-relaxed">
              {project.techStack.slice(0, 3).join(" · ")}
            </dd>
          </div>

          <div className="p-5 md:p-6 border-r border-[#E2E8F0]">
            <dt className="text-xs font-semibold text-[#475569] mb-1.5">
              Key Outcome
            </dt>
            <dd className="text-xs md:text-sm font-semibold text-[#0F172A] leading-snug">
              {project.results[0] || "Shipped to production"}
            </dd>
          </div>

          <div className="p-5 md:p-6">
            <dt className="text-xs font-semibold text-[#475569] mb-1.5">
              Status
            </dt>
            <dd className="space-y-1">
              {liveUrl ? (
                <>
                  <p className="text-xs md:text-sm font-semibold text-[#0F172A]">
                    Live in Production
                  </p>
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#475569] hover:text-[#0F172A] underline underline-offset-2 transition-colors max-w-full"
                  >
                    <span className="truncate">{liveHost}</span>
                    <ArrowUpRight size={12} className="shrink-0" />
                  </a>
                </>
              ) : (
                <>
                  <p className="text-xs md:text-sm font-semibold text-[#0F172A]">
                    Shipped Case Study
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Live link updating soon
                  </p>
                </>
              )}
            </dd>
          </div>
        </dl>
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

        {allProjects.length > 1 && prevProject && nextProject && (
          <nav
            aria-label="Project navigation"
            className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]"
          >
            <Link
              href={`/portfolio/${prevProject.slug}`}
              className="group p-6 md:p-7 hover:bg-[#F8FAFC] transition-colors flex flex-col justify-center"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] group-hover:text-[#0F172A] mb-1.5 transition-colors">
                <ArrowLeft
                  size={14}
                  className="transition-transform duration-150 group-hover:-translate-x-1"
                />
                <span>Previous Project</span>
              </span>
              <span className="font-display text-lg md:text-xl font-bold text-[#0F172A]">
                {prevProject.title}
              </span>
              <span className="text-xs text-[#475569] mt-0.5">
                {prevProject.category}
              </span>
            </Link>

            <Link
              href="/portfolio"
              className="px-6 py-4 md:px-7 hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors inline-flex items-center justify-center whitespace-nowrap min-h-[48px]"
            >
              All Projects
            </Link>

            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="group p-6 md:p-7 hover:bg-[#F8FAFC] transition-colors flex flex-col justify-center md:items-end md:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] group-hover:text-[#0F172A] mb-1.5 transition-colors">
                <span>Next Project</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </span>
              <span className="font-display text-lg md:text-xl font-bold text-[#0F172A]">
                {nextProject.title}
              </span>
              <span className="text-xs text-[#475569] mt-0.5">
                {nextProject.category}
              </span>
            </Link>
          </nav>
        )}
      </Section>
    </div>
  );
}
