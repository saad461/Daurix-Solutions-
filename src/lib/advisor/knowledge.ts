export interface Intent {
  id: string;
  keywords: string[];
  title: string;
  response: string;
  category: "industry" | "technical" | "feature" | "meta";
  suggestions: string[];
}

export const KNOWLEDGE_BASE: Intent[] = [
  // GREETINGS
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening", "yo"],
    title: "Welcome to Daurix Solutions",
    response: "Hello! I'm your Daurix Technical Advisor. I can help you architect your next SaaS, E-commerce platform, or custom Enterprise solution. What are you looking to build today?",
    category: "meta",
    suggestions: ["Build a SaaS MVP", "E-commerce Architecture", "Pricing & Timelines"]
  },

  // STARTUP & FOUNDER TRACK
  {
    id: "startup-mvp",
    keywords: ["startup", "founder", "mvp", "launch", "seed", "bootstrap", "investor", "validate"],
    title: "Startup MVP Strategy",
    response: "For founders, speed and validation are everything. We specialize in 'Lean Engineering'—building a production-ready MVP in 6-8 weeks that is scalable enough for a Series A but lean enough to pivot. We focus on core 'Killer Features' and leverage Next.js + Supabase to minimize infrastructure overhead.",
    category: "industry",
    suggestions: ["6-week MVP Roadmap", "Technical Debt Management", "Investor-Ready Tech Stack"]
  },
  {
    id: "startup-scale",
    keywords: ["scaling", "growth", "performance", "optimize", "infrastructure", "100k users"],
    title: "Architecting for Scale",
    response: "Scaling isn't just about bigger servers; it's about efficient data patterns. We use Next.js Partial Prerendering (PPR) and Supabase's global edge network to ensure your app stays fast from 1 to 1M users. Our architectures are designed to handle sudden traffic spikes without cost-bloat.",
    category: "industry",
    suggestions: ["Global Edge Deployment", "Database Indexing Strategy", "Caching Layers"]
  },

  // INDUSTRIES
  {
    id: "saas-enterprise",
    keywords: ["saas", "software as a service", "b2b", "subscription", "platform", "multi-tenant", "tenancy"],
    title: "Enterprise SaaS Architecture",
    response: "For enterprise SaaS platforms, we architect for 'Elastic Scalability'. Our core recommendation is a multi-tenant Next.js application leveraging Supabase for Row-Level Security (RLS). This ensures absolute data isolation between customers while maintaining a shared, high-performance codebase. We integrate Stripe for serverless billing orchestration.",
    category: "industry",
    suggestions: ["Multi-tenancy isolation", "Scaling to 1M users", "Stripe Billing logic"]
  },
  {
    id: "ecommerce-luxury",
    keywords: ["ecommerce", "e-commerce", "shop", "store", "checkout", "retail", "brand", "luxury"],
    title: "High-Performance E-commerce",
    response: "Luxury retail demands sub-500ms Time-to-Interactive. We utilize a Headless Architecture: Next.js on the frontend for extreme SEO and speed, coupled with Shopify's Storefront API or a custom MedusaJS backend. This decoupling allows for immersive Framer Motion experiences without compromising checkout reliability.",
    category: "industry",
    suggestions: ["Headless vs Monolithic", "Conversion optimization", "SEO for Luxury"]
  },
  {
    id: "fintech-security",
    keywords: ["fintech", "banking", "payment", "wallet", "crypto", "transaction", "audit", "compliance"],
    title: "Bank-Grade Fintech Security",
    response: "Fintech requirements center on 'Immutability and Auditability'. We implement an event-sourced architecture where every transaction is cryptographically signed and stored with full audit logs. We use AES-256 at-rest encryption and strict TLS 1.3 for all data in transit, ensuring SOC2 compliance readiness from day one.",
    category: "industry",
    suggestions: ["SOC2 Compliance", "Audit logging", "Encryption standards"]
  },
  {
    id: "healthcare-hipaa",
    keywords: ["healthcare", "medical", "hipaa", "patient", "clinic", "health", "records"],
    title: "Healthcare & HIPAA Compliance",
    response: "Our healthcare solutions prioritize 'Privacy-First Design'. We utilize specialized HIPAA-compliant cloud partitions, ensuring all Protected Health Information (PHI) is isolated. Our stack includes robust MFA, detailed access logs, and automated data backups with point-in-time recovery.",
    category: "industry",
    suggestions: ["HIPAA Architecture", "Patient data privacy", "Encryption"]
  },

  // TECHNICAL TOPICS
  {
    id: "tech-nextjs",
    keywords: ["nextjs", "next.js", "react", "frontend", "ssr", "ssg", "ppr"],
    title: "Next.js 16 Ecosystem",
    response: "We are early adopters of Next.js 16 and React 19. Our applications utilize Partial Prerendering (PPR) for the ultimate balance of static speed and dynamic power. By using Server Components, we reduce client-side JavaScript by up to 80%, resulting in perfect Lighthouse scores.",
    category: "technical",
    suggestions: ["React Server Components", "Lighthouse 100", "Tailwind 4"]
  },
  {
    id: "tech-supabase",
    keywords: ["supabase", "database", "postgresql", "backend", "auth", "realtime"],
    title: "Supabase Backend Orchestration",
    response: "Supabase is our engine of choice for 'Real-time Backend' needs. It provides a robust PostgreSQL foundation with built-in Auth, Storage, and Real-time listeners. We leverage its PostgREST capabilities to eliminate standard API boilerplate, allowing us to build 3x faster than traditional Node.js setups.",
    category: "technical",
    suggestions: ["PostgreSQL RLS", "Real-time Sync", "Edge Functions"]
  },
  {
    id: "tech-tailwind",
    keywords: ["tailwind", "css", "styling", "design system", "ui"],
    title: "Tailwind CSS 4 & Design Systems",
    response: "We utilize Tailwind CSS 4 for 'Atomic Styling'. This ensures a lightweight, highly maintainable CSS bundle. Our design systems are built on a foundation of CSS variables, allowing for instant theme switching (Dark/Light/Brand) and sub-pixel precision across all screen sizes.",
    category: "technical",
    suggestions: ["Atomic Design", "Responsive Strategy", "Theming"]
  },

  // FEATURES
  {
    id: "feature-ai",
    keywords: ["ai", "machine learning", "llm", "gpt", "chatbot", "rag", "vector"],
    title: "Applied AI & RAG",
    response: "Our AI strategy goes beyond simple chat. We implement Retrieval-Augmented Generation (RAG) using vector databases like pgvector in Supabase. This allows your application to 'understand' your proprietary data and provide context-aware technical or business insights with zero hallucination.",
    category: "feature",
    suggestions: ["Vector Embeddings", "RAG Pipeline", "AI Automation"]
  },
  {
    id: "feature-realtime",
    keywords: ["realtime", "live", "chat", "collaboration", "sync", "socket"],
    title: "Real-time Collaboration",
    response: "For collaborative tools, we implement 'State Synchronization' using WebSockets or Supabase Realtime. Whether it's live document editing or real-time dashboards, we ensure all clients stay perfectly in sync with minimal latency and high conflict-resolution reliability.",
    category: "feature",
    suggestions: ["WebSocket scaling", "Latency reduction", "Conflict resolution"]
  },
  {
    id: "feature-auth",
    keywords: ["auth", "authentication", "login", "sso", "mfa", "oauth", "security"],
    title: "Enterprise Authentication",
    response: "We implement 'Identity-as-a-Service' using Supabase Auth or Clerk. Our standard setup includes Passwordless Magic Links, OAuth (Google, GitHub, Apple), and Multi-Factor Authentication (MFA). We prioritize secure session management and JWT handling at the edge.",
    category: "feature",
    suggestions: ["SSO Integration", "MFA Setup", "Edge Middleware Auth"]
  },

  // META / ADVISORY
  {
    id: "meta-pricing",
    keywords: ["price", "cost", "how much", "budget", "quote", "rate", "billing"],
    title: "Project Investment & Value",
    response: "At Daurix, we view development as a 'Strategic Investment'. While we provide standard MVP packages, we typically offer bespoke quotes based on your specific architectural complexity. Our goal is to maximize ROI by building scalable foundations that grow with your business.",
    category: "meta",
    suggestions: ["Calculate Project Cost", "Retainer Models", "Book Discovery Call"]
  },
  {
    id: "meta-timeline",
    keywords: ["time", "duration", "schedule", "how long", "launch", "deadline"],
    title: "Execution Timelines",
    response: "We operate in 'High-Velocity Sprints'. A typical MVP (Minimum Viable Product) cycle is 6-10 weeks. This includes architectural discovery, design, development, and a production-ready launch. We prioritize continuous delivery, so you see progress every 14 days.",
    category: "meta",
    suggestions: ["6-week MVP roadmap", "Agile Sprints", "Launch strategy"]
  }
];

export const FALLBACK_INTENT: Intent = {
  id: "fallback",
  keywords: [],
  title: "Bespoke Technical Strategy",
  response: "That's an ambitious vision. To provide a professional architectural roadmap, I'd need to analyze your specific requirements for scale, security, and integration. Daurix specializes in Next.js + Supabase ecosystems that are optimized for both performance and strategic business goals. Shall we define your roadmap in a Discovery Call?",
  category: "meta",
  suggestions: ["Define Technical Requirements", "Architecture Deep-Dive", "Book a Discovery Call"]
};
