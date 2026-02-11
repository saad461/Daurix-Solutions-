import React, { Suspense } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import PortfolioClient from "./PortfolioClient";
import { getProjects } from "@/lib/data";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore the success stories of Daurix Solutions. A showcase of our bespoke software, SaaS platforms, and high-performance web applications.",
};

async function PortfolioGrid() {
  const projects = await getProjects();
  return <PortfolioClient projects={projects} />;
}

export default function PortfolioPage() {
  return (
    <div className="pt-24 pb-20">
      <Section className="text-center pb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat">
          Engineering <span className="text-brand-blue">Success Stories.</span>
        </h1>
        <p className="text-brand-offwhite/60 text-lg max-w-2xl mx-auto">
          Explore the diverse range of bespoke solutions we&apos;ve crafted for
          enterprise clients and high-growth startups.
        </p>
      </Section>

      <Suspense fallback={<div className="h-96 flex items-center justify-center text-brand-offwhite/20">Architecting Portfolio...</div>}>
        <PortfolioGrid />
      </Suspense>

      <Section className="mt-20">
        <div className="bg-brand-blue/10 p-12 md:p-20 rounded-[40px] text-center border border-brand-blue/20">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 font-montserrat">
            See How We Can Elevate <br />
            Your Next Project.
          </h2>
          <Link href="/contact">
            <Button size="lg" className="px-10">Discuss Your Project</Button>
          </Link>
        </div>
      </Section>
    </div>
  );
}
