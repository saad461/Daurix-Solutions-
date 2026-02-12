export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  featuredImage: string;
  images: string[];
  url: string;
  techStack: string[];
  slug: string;
}

export interface Service {
  title: string;
  description: string;
  features: string[];
}

// Hardcoded projects data for direct management without Sanity
const projects: Project[] = [
  {
    title: "Byon.site",
    category: "Industrial SaaS",
    slug: "byon-site",
    description: "Precision SVG optimization platform for industrial laser cutting. Engineered for high-accuracy path simplification and production-ready CAD exports.",
    image: "/projects/byon-site.png",
    featuredImage: "/projects/byon-site.png",
    images: [
      "/projects/byon-site/1.png",
      "/projects/byon-site/2.png",
      "/projects/byon-site/3.png",
      "/projects/byon-site/4.png"
    ],
    url: "https://byon.site",
    techStack: ["Next.js", "TypeScript", "Rust/Wasm", "Tailwind CSS", "Vercel"]
  },
  {
    title: "Aaleimran Organization",
    category: "Non-Profit ERP",
    slug: "aaleimran-welfare",
    description: "Enterprise-grade financial transparency and donation management system for non-profit organizations, focusing on real-time auditing and community impact reporting.",
    image: "/projects/aaleimran-welfare.png",
    featuredImage: "/projects/aaleimran-welfare.png",
    images: ["/projects/aaleimran-welfare.png"],
    url: "https://aaleimranwelfare.org",
    techStack: ["Next.js", "Supabase", "Node.js", "Tailwind CSS", "D3.js"]
  },
  {
    title: "Musarat Boutique",
    category: "Luxury E-commerce",
    slug: "musarat-boutique",
    description: "High-end luxury fashion e-commerce experience featuring a bespoke headless checkout, real-time inventory synchronization, and immersive brand storytelling.",
    image: "/projects/musarat-boutique.png",
    featuredImage: "/projects/musarat-boutique.png",
    images: [
      "/projects/musarat-boutique/1.png",
      "/projects/musarat-boutique/2.png",
      "/projects/musarat-boutique/3.png",
      "/projects/musarat-boutique/4.png"
    ],
    url: "https://musaratbotique.store",
    techStack: ["Next.js", "Shopify API", "Framer Motion", "Tailwind CSS", "Stripe"]
  },
  {
    title: "FitNeura",
    category: "Health-Tech",
    slug: "fitneura",
    description: "Advanced fitness intelligence platform featuring 20+ clinical-grade calculation tools and personalized workout generation based on biometric data.",
    image: "/projects/fitneura.png",
    featuredImage: "/projects/fitneura.png",
    images: [
      "/projects/fitneura/1.png",
      "/projects/fitneura/2.png"
    ],
    url: "https://fitneura.site",
    techStack: ["React", "Supabase", "Tailwind CSS", "PostgreSQL", "Radix UI"]
  },
  {
    title: "Daurix Skills",
    category: "Ed-Tech AI",
    slug: "daurix-skills",
    description: "AI-driven skill assessment and validation ecosystem designed to bridge the gap between educational credentials and industry-standard technical proficiencies.",
    image: "/projects/daurix-skills.png",
    featuredImage: "/projects/daurix-skills.png",
    images: [
      "/projects/daurix-skills/1.png",
      "/projects/daurix-skills/2.png",
      "/projects/daurix-skills/3.png",
      "/projects/daurix-skills/4.png"
    ],
    url: "https://daurix-skills.vercel.app",
    techStack: ["Next.js", "OpenAI API", "Pinecone", "Tailwind CSS", "Supabase"]
  }
];

const services: Service[] = [
  {
    title: "Custom Software Development",
    description: "Tailored solutions built for your unique business logic, focusing on scalability and performance.",
    features: ["Enterprise Solutions", "Legacy Modernization", "API Integration"]
  },
  {
    title: "SaaS Product Engineering",
    description: "From MVP to full-scale platform, multi-tenancy, and robust subscription models.",
    features: ["Multi-tenancy", "Scalable Architecture", "Cloud-Native Design"]
  },
  {
    title: "Web & Mobile Application Development",
    description: "Intuitive and high-performance digital experiences across all devices and platforms.",
    features: ["Cross-Platform Support", "UI/UX Excellence", "Real-time Sync"]
  },
  {
    title: "Digital Strategy & Consulting",
    description: "Technology roadmap, market analysis, and digital transformation strategy to power your growth.",
    features: ["ROI Optimization", "Tech Roadmap", "Modernization Strategy"]
  }
];

export async function getProjects(): Promise<Project[]> {
  // Directly return hardcoded data as requested
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find(p => p.slug === slug);
}

export async function getServices(): Promise<Service[]> {
  return services;
}
