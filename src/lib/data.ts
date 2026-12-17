export interface Project {
  title: string;
  category: string;
  description: string;
  challenge: string;
  results: string[];
  architecture: string[];
  image: string;
  featuredImage: string;
  images: string[];
  url?: string;
  techStack: string[];
  slug: string;
}

export interface Service {
  title: string;
  description: string;
  features: string[];
}

const projects: Project[] = [
  {
    title: "Byon.site",
    category: "Industrial SaaS",
    slug: "byon-site",
    description:
      "Precision SVG optimization platform for industrial laser cutting. Engineered for high-accuracy path simplification and production-ready CAD exports.",
    challenge:
      "Industrial laser cutting requires sub-millimeter precision. Traditional SVG optimizers often distort curves, leading to manufacturing errors. Byon needed a solution that reduced file size without compromising path integrity.",
    results: [
      "90% reduction in SVG path complexity",
      "Sub-50ms processing time for complex industrial designs",
      "Direct integration with major CAD software standards",
    ],
    architecture: [
      "Rust-based geometric optimization engine",
      "WebAssembly (Wasm) for near-native browser performance",
      "Next.js 16 for the high-performance UI",
      "Vercel Edge Functions for global processing",
    ],
    image: "/projects/byon-site.webp",
    featuredImage: "/projects/byon-site.webp",
    images: [
      "/projects/byon-site/1.webp",
      "/projects/byon-site/2.webp",
      "/projects/byon-site/3.webp",
      "/projects/byon-site/4.webp",
    ],
    // Temporarily paused until the new live URL is ready
    url: undefined,
    techStack: ["Next.js", "TypeScript", "Rust/Wasm", "Tailwind CSS", "Vercel"],
  },
  {
    title: "Aaleimran Organization",
    category: "Non-Profit ERP",
    slug: "aaleimran-welfare",
    description:
      "Enterprise-grade financial transparency and donation management system for non-profit organizations, focusing on real-time auditing and community impact reporting.",
    challenge:
      "Maintaining donor trust requires absolute financial transparency. The organization needed a way to track every donation from entry to impact, with real-time auditing accessible to the public.",
    results: [
      "Automated tracking for 25+ Mosques and 150+ Houses built",
      "Real-time audit logs for 1000+ monthly ration bag distributions",
      "100% data immutability for financial transactions",
    ],
    architecture: [
      "Supabase Row-Level Security (RLS) for multi-role data protection",
      "PostgreSQL Event-Sourcing for transaction history",
      "D3.js for interactive impact visualization",
      "Next.js Server Components for SEO-optimized public reporting",
    ],
    image: "/projects/aaleimran-welfare.webp",
    featuredImage: "/projects/aaleimran-welfare.webp",
    images: ["/projects/aaleimran-welfare.webp"],
    url: "https://www.aaleimranwelfare.org",
    techStack: ["Next.js", "Supabase", "Node.js", "Tailwind CSS", "D3.js"],
  },
  {
    title: "Musarat Boutique",
    category: "Luxury E-commerce",
    slug: "musarat-boutique",
    description:
      "High-end luxury fashion e-commerce experience featuring a bespoke headless checkout, real-time inventory synchronization, and immersive brand storytelling.",
    challenge:
      "The legacy PHP site suffered from slow load times and a disconnected mobile experience. The brand needed a 'Luxury-Fast' interface that felt like an editorial magazine while maintaining 99.9% checkout uptime.",
    results: [
      "45% increase in mobile conversion rates",
      "Sub-200ms page transitions using Framer Motion",
      "Seamless Shopify Storefront API integration",
    ],
    architecture: [
      "Next.js 16 with Partial Prerendering (PPR)",
      "Headless Shopify Storefront API for commerce logic",
      "Framer Motion for editorial-grade animations",
      "Stripe Elements for a bespoke checkout experience",
    ],
    image: "/projects/musarat-boutique.webp",
    featuredImage: "/projects/musarat-boutique.webp",
    images: [
      "/projects/musarat-boutique/1.webp",
      "/projects/musarat-boutique/2.webp",
      "/projects/musarat-boutique/3.webp",
      "/projects/musarat-boutique/4.webp",
    ],
    // Temporarily paused until the new live URL is ready
    url: undefined,
    techStack: [
      "Next.js",
      "Shopify API",
      "Framer Motion",
      "Tailwind CSS",
      "Stripe",
    ],
  },
  {
    title: "FitNeura",
    category: "Health-Tech",
    slug: "fitneura",
    description:
      "Advanced fitness intelligence platform featuring 20+ clinical-grade calculation tools and personalized workout generation based on biometric data.",
    challenge:
      "Generic calorie calculators fail for athletes with specific body compositions. FitNeura needed to implement 20+ clinically validated formulas (Mifflin-St Jeor, Epley) into a cohesive, high-speed UX.",
    results: [
      "5,000+ monthly calculations performed",
      "Personalized PDF roadmap generation in <2 seconds",
      "Zero-database-latency for complex calculation chains",
    ],
    architecture: [
      "React 19 for reactive UI state management",
      "MathJS for precise clinical calculations",
      "Radix UI for accessible tool interfaces",
      "PostgreSQL for anonymized biometric trend analysis",
    ],
    image: "/projects/fitneura.webp",
    featuredImage: "/projects/fitneura.webp",
    images: ["/projects/fitneura/1.webp", "/projects/fitneura/2.webp"],
    // Temporarily paused until the new live URL is ready
    url: undefined,
    techStack: ["React", "Supabase", "Tailwind CSS", "PostgreSQL", "Radix UI"],
  },
  {
    title: "Daurix Skills",
    category: "Ed-Tech AI",
    slug: "daurix-skills",
    description:
      "AI-driven skill assessment and validation ecosystem designed to bridge the gap between educational credentials and industry-standard technical proficiencies.",
    challenge:
      "Resumes are often inaccurate. Daurix Skills needed an AI engine that could audit a user's technical output in real-time, detecting 'Logic Gaps' and verifying human-driven code authorship.",
    results: [
      "AI-driven gap analysis for 10+ technical stacks",
      "Real-time logic replay for recruiter verification",
      "Verified 'Proof of Skill' badges for 500+ users",
    ],
    architecture: [
      "Gemini 3 Flash for high-speed semantic code audit",
      "Vector Database (Pinecone) for skill-gap clustering",
      "Next.js 16 Server Actions for secure AI orchestration",
      "Supabase Realtime for live audit feedback",
    ],
    image: "/projects/daurix-skills.webp",
    featuredImage: "/projects/daurix-skills.webp",
    images: [
      "/projects/daurix-skills/1.webp",
      "/projects/daurix-skills/2.webp",
      "/projects/daurix-skills/3.webp",
      "/projects/daurix-skills/4.webp",
    ],
    // Temporarily paused until the new live URL is ready
    url: undefined,
    techStack: ["Next.js", "OpenAI API", "Pinecone", "Tailwind CSS", "Supabase"],
  },
];

const services: Service[] = [
  {
    title: "Business Websites & Landing Pages",
    description:
      "Fast, mobile-friendly websites designed to showcase your brand clearly, rank well on Google, and turn visitors into leads.",
    features: ["Mobile-First Design", "Fast Page Speed", "SEO & Contact Forms"],
  },
  {
    title: "Online Stores & Checkout",
    description:
      "Custom e-commerce storefronts supporting Cash on Delivery (COD), WhatsApp orders, Safepay, PayFast, Shopify, or Stripe so customers in Pakistan and abroad can buy with confidence.",
    features: ["COD, Safepay & Stripe", "Smooth Mobile Cart", "WhatsApp & Inventory Sync"],
  },
  {
    title: "Startup MVPs & Web Apps",
    description:
      "Focused Version 1 software products with user logins, clean dashboards, and monthly billing so you can launch fast.",
    features: ["User Accounts", "Subscription Billing", "Clean Dashboards"],
  },
  {
    title: "Custom Business Tools & AI",
    description:
      "Client portals, booking workflows, interactive calculators, and practical AI assistants built around your workflow.",
    features: [
      "Client Portals",
      "AI Assistants",
      "Workflow Automation",
    ],
  },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}

export async function getServices(): Promise<Service[]> {
  return services;
}
