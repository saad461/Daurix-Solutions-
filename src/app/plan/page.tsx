import ProjectPlanner from "@/components/ui/ProjectPlanner";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Strategic Planner | Daurix Solutions",
  description: "Estimate your project investment and timeline with our interactive strategic planner. Professional roadmaps for SaaS, E-commerce, and Custom Software.",
};

export default function PlanPage() {
  return (
    <main className="min-h-screen pt-24 md:pt-32 pb-20 px-6 bg-brand-charcoal text-brand-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Strategic <span className="text-blue-500">Project Planner</span>
          </h1>
          <p className="text-brand-offwhite/60 text-lg max-w-2xl mx-auto">
            Get an instant architectural roadmap and investment estimate for your next digital venture.
            Built on industry benchmarks and high-velocity delivery standards.
          </p>
        </div>

        <ProjectPlanner />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-5xl mx-auto">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Transparent Pricing</h3>
            <p className="text-sm text-brand-offwhite/40">No hidden fees. We provide clear investment ranges based on functional complexity and business goals.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Agile Delivery</h3>
            <p className="text-sm text-brand-offwhite/40">Our estimates assume high-velocity 2-week sprints with continuous deployment and feedback loops.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Strategic Launch</h3>
            <p className="text-sm text-brand-offwhite/40">We don&apos;t just build; we strategize for market entry, scalability, and technical longevity.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
