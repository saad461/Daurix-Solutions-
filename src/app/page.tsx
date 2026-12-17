import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getProjects } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata, getAbsoluteUrl } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Expertise } from "@/components/home/Expertise";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ClientOutcomes } from "@/components/home/ClientOutcomes";
import { Process } from "@/components/home/Process";
import { Ecosystem } from "@/components/home/Ecosystem";
import { CTA } from "@/components/home/CTA";

const homeTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: siteConfig.tagline,
    description: siteConfig.description,
    path: "/",
    ogTitle: homeTitle,
  }),
  title: {
    absolute: homeTitle,
  },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  description: siteConfig.description,
  url: getAbsoluteUrl("/"),
  inLanguage: ["en", "ur"],
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: getAbsoluteUrl("/"),
  },
};

async function FeaturedWorkSection() {
  const projects = await getProjects();
  const featured = projects.slice(0, 3);
  return <FeaturedProjects projects={featured} />;
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <Hero />
      <Intro />
      <Expertise />
      <Suspense
        fallback={
          <div className="h-[420px] flex items-center justify-center bg-[#F8FAFC] text-[#475569] text-sm">
            Loading selected engineering work...
          </div>
        }
      >
        <FeaturedWorkSection />
      </Suspense>
      <ClientOutcomes />
      <Process />
      <Ecosystem />
      <CTA />
    </>
  );
}
