import React from "react";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-24 pb-20">
      <Section>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-brand-offwhite/40 hover:text-brand-blue transition-colors mb-12 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-brand-blue font-bold tracking-[0.2em] text-xs mb-4 block uppercase">
              Case Study / {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 font-montserrat tracking-tight">
              {project.title}
            </h1>
            <p className="text-brand-offwhite/70 text-lg leading-relaxed mb-10 max-w-xl">
              {project.description}
            </p>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-offwhite/30 mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-brand-gray/30 border border-white/5 rounded-lg text-sm text-brand-offwhite/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <Link href={project.url} target="_blank">
                <Button size="lg" className="group">
                  Visit Live Project <ArrowUpRight size={20} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-60" />
          </div>
        </div>
      </Section>

      <Section className="mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
          <div>
            <h3 className="text-2xl font-bold mb-4 font-montserrat">The Challenge</h3>
            <p className="text-brand-offwhite/60 leading-relaxed">
              We were tasked with creating a solution that could handle complex data workflows while maintaining a premium, intuitive user experience. The primary goal was to ensure scalability and high performance under heavy load.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 font-montserrat">The Solution</h3>
            <p className="text-brand-offwhite/60 leading-relaxed">
              Leveraging a modern tech stack centered around Next.js and specialized backend services, we built a modular architecture that allows for rapid iteration and seamless feature deployments.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 font-montserrat">The Result</h3>
            <ul className="space-y-3">
              {[
                "100% Custom Architecture",
                "Optimized Performance Metrics",
                "Scalable Infrastructure",
                "Seamless Third-party Integrations"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-brand-offwhite/60">
                  <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
