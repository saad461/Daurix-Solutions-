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
    <div className="bg-brand-charcoal text-brand-offwhite">
      <Section className="text-center pt-32 md:pt-40 pb-12">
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
            Ready to Architect <br />
            Your Next Vision?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link href="/contact">
              <Button size="lg" className="px-10 w-full sm:w-auto">Discuss Your Project</Button>
            </Link>
            <Link href="/plan">
              <Button size="lg" variant="outline" className="px-10 w-full sm:w-auto bg-white/5 backdrop-blur-sm border-white/10 text-white hover:border-brand-blue transition-colors">
                Strategic Project Planner
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
