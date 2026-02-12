export interface AdvisorResponse {
  id: string;
  text: string;
  suggestions?: string[];
  cta?: {
    text: string;
    url: string;
  };
}

export const ADVISOR_KNOWLEDGE = {
  welcome: {
    id: "welcome",
    text: "Hi! I'm the Daurix Project Advisor. I can help you scope your project, estimate timelines, or recommend the best tech stack for your vision. What are we building today?",
    suggestions: ["Build a SaaS platform", "Launch E-commerce", "AI Integration", "Fintech Security"]
  },
  fallback: {
    id: "fallback",
    text: "That sounds like a compelling vision. To give you the most accurate technical architecture, I'd need to dive deeper into your specific requirements. Generally, for a project of this scale, I recommend a Next.js 16 + Supabase + Tailwind 4 stack for maximum performance and scalability. Shall we discuss this in a Discovery Call?",
    suggestions: ["Book a Discovery Call", "Technical Stack Details", "Estimated Timelines"]
  },
  categories: {
    saas: {
      keywords: ["saas", "platform", "subscription", "dashboard", "portal", "multi-tenant"],
      response: "For SaaS platforms, we focus on a 'Cloud-Native' architecture. We use Next.js for the frontend/API, Supabase for multi-tenant database security, and Stripe for subscription management. This ensures you can scale from 10 to 100,000 users without refactoring.",
      suggestions: ["How do we handle multi-tenancy?", "Scaling strategy", "Stripe integration"]
    },
    ecommerce: {
      keywords: ["ecommerce", "e-commerce", "shop", "store", "shopping", "checkout", "cart"],
      response: "Luxury e-commerce requires sub-second load times. We architect headless solutions using Next.js and Shopify's Storefront API. This gives you total design freedom with the world's most robust checkout engine.",
      suggestions: ["Headless vs Standard", "Performance optimization", "Custom checkout"]
    },
    ai: {
      keywords: ["ai", "machine learning", "llm", "gpt", "chatbot", "automation", "intelligence"],
      response: "AI integration at Daurix focuses on 'Functional Intelligence'. We don't just add a chat; we automate workflows using Vercel AI SDK and vector databases like Pinecone to give your app context-aware capabilities.",
      suggestions: ["Vector database choice", "LLM optimization", "AI workflows"]
    },
    fintech: {
      keywords: ["fintech", "payment", "crypto", "banking", "wallet", "financial", "audit"],
      response: "Fintech projects demand 'Bank-Grade' security. We implement Row Level Security (RLS) in PostgreSQL, AES-256 encryption for sensitive data, and comprehensive audit logging to ensure full compliance and trust.",
      suggestions: ["Security protocols", "Supabase Auth", "Compliance details"]
    },
    security: {
      keywords: ["security", "secure", "auth", "login", "encryption", "protected", "compliance"],
      response: "Security isn't a feature; it's our foundation. We use Next.js Middleware for edge-level protection and Supabase's identity management for enterprise-grade authentication including MFA.",
      suggestions: ["MFA implementation", "Edge security", "Data privacy"]
    }
  },
  techStack: {
    keywords: ["stack", "tech", "technology", "nextjs", "react", "supabase", "tailwind", "framer"],
    response: "Our signature stack is Next.js 16 (React 19), Tailwind CSS 4, and Supabase. This combination provides the best developer velocity and end-user performance currently available in the market.",
    suggestions: ["Why Tailwind 4?", "Supabase vs Firebase", "Performance metrics"]
  },
  timeline: {
    keywords: ["time", "how long", "timeline", "duration", "schedule", "launch"],
    response: "Most MVP (Minimum Viable Product) cycles at Daurix are 6-10 weeks. For enterprise-grade platforms, we work in 2-week agile sprints to ensure constant delivery of value.",
    suggestions: ["MVP roadmap", "Agile process", "Book Discovery Call"]
  },
  pricing: {
    keywords: ["price", "cost", "how much", "budget", "quote", "rate"],
    response: "Since every project we build is bespoke, pricing depends on your specific architectural requirements. The best way to get a tailored quote is to hop on a quick Discovery Call.",
    suggestions: ["Book a Discovery Call", "How we quote", "Typical MVP cost"]
  }
};

export function getAdvisorResponse(input: string): AdvisorResponse {
  const query = input.toLowerCase();

  // Check categories
  for (const [key, category] of Object.entries(ADVISOR_KNOWLEDGE.categories)) {
    if (category.keywords.some(k => query.includes(k))) {
      return {
        id: `cat-${key}`,
        text: category.response,
        suggestions: category.suggestions
      };
    }
  }

  // Check tech stack
  if (ADVISOR_KNOWLEDGE.techStack.keywords.some(k => query.includes(k))) {
    return {
      id: "tech-stack",
      text: ADVISOR_KNOWLEDGE.techStack.response,
      suggestions: ADVISOR_KNOWLEDGE.techStack.suggestions
    };
  }

  // Check timeline
  if (ADVISOR_KNOWLEDGE.timeline.keywords.some(k => query.includes(k))) {
    return {
      id: "timeline",
      text: ADVISOR_KNOWLEDGE.timeline.response,
      suggestions: ADVISOR_KNOWLEDGE.timeline.suggestions
    };
  }

  // Check pricing
  if (ADVISOR_KNOWLEDGE.pricing.keywords.some(k => query.includes(k))) {
    return {
      id: "pricing",
      text: ADVISOR_KNOWLEDGE.pricing.response,
      suggestions: ADVISOR_KNOWLEDGE.pricing.suggestions,
      cta: {
        text: "Book Discovery Call",
        url: "/contact"
      }
    };
  }

  // Final fallback
  return {
    ...ADVISOR_KNOWLEDGE.fallback,
    cta: {
      text: "Book Discovery Call",
      url: "/contact"
    }
  };
}
