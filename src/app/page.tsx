import React, { Suspense } from "react";
import { getProjects } from "@/lib/data";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Expertise } from "@/components/home/Expertise";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Process } from "@/components/home/Process";
import { Ecosystem } from "@/components/home/Ecosystem";
import { CTA } from "@/components/home/CTA";

async function FeaturedWorkSection() {
  const projects = await getProjects();
  const featured = projects.slice(0, 3);
  return <FeaturedProjects projects={featured} />;
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Expertise />
      <Suspense fallback={<div className="h-[600px] flex items-center justify-center bg-brand-charcoal text-brand-offwhite/20">Loading Featured Work...</div>}>
        <FeaturedWorkSection />
      </Suspense>
      <Process />
      <Ecosystem />
      <CTA />
    </>
  );
}
