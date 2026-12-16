export interface KnowledgeEntry {
  id: string;
  title: string;
  keywords: string[];
  response: string;
  suggestions: string[];
}

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "websites-mvp",
    title: "Business Websites & Startup MVPs",
    keywords: ["website", "landing", "saas", "mvp", "app", "startup", "platform"],
    response:
      "We build fast, mobile-friendly business websites in 1–2 weeks and Version 1 startup apps (with user accounts, dashboards, and Stripe payments) in 3–6 weeks—using clean, modern code you own 100%.",
    suggestions: [
      "Online Store & Checkout",
      "Project timeline & budget",
      "AI Features & Automation",
    ],
  },
  {
    id: "ecommerce-headless",
    title: "Online Stores & Checkout",
    keywords: ["ecommerce", "e-commerce", "shopify", "store", "storefront", "checkout", "shop"],
    response:
      "We build fast online storefronts connected to Shopify or Stripe checkout—designed for smooth mobile shopping, clean product pages, and reliable inventory tracking.",
    suggestions: [
      "Business Websites & MVPs",
      "Project timeline & budget",
      "Hosting & Code Ownership",
    ],
  },
  {
    id: "ai-tools",
    title: "Practical AI & Automation",
    keywords: ["ai", "llm", "chatbot", "gemini", "openai", "search", "automation"],
    response:
      "We add practical AI tools like helpful customer Q&A assistants, smart search over your documents, and automated workflows—built securely on the server with zero risk to your data.",
    suggestions: [
      "Business Websites & MVPs",
      "Hosting & Code Ownership",
      "Project timeline & budget",
    ],
  },
  {
    id: "tech-ownership",
    title: "Hosting, Security & Ownership",
    keywords: [
      "supabase",
      "database",
      "hosting",
      "security",
      "vercel",
      "ownership",
      "code",
      "maintenance",
    ],
    response:
      "Every site launches with SSL security, fast cloud hosting on Vercel or your preferred host, and Supabase/PostgreSQL databases. We transfer 100% of your code and accounts at launch with zero lock-in.",
    suggestions: [
      "Business Websites & MVPs",
      "AI Features & Automation",
      "Project timeline & budget",
    ],
  },
  {
    id: "pricing-timeline",
    title: "Typical Budget & Launch Time",
    keywords: ["cost", "price", "budget", "timeline", "weeks", "estimate", "quote", "how much"],
    response:
      "Starter websites start at just $60 (1–2 weeks) as our introductory trust-first package, online stores start from $250 (2–4 weeks), and custom startup MVPs start from $550+ (3–6 weeks). Try our Budget Planner for an instant estimate.",
    suggestions: [
      "Business Websites & MVPs",
      "Online Store & Checkout",
      "Hosting & Code Ownership",
    ],
  },
];

export const FALLBACK_INTENT: KnowledgeEntry = {
  id: "fallback",
  title: "Custom Project Chat",
  keywords: [],
  response:
    "Every business has unique goals. Share what you want to build on our Contact page and we will reply within one business day with a clear plan, timeline, and budget range.",
  suggestions: [
    "Business Websites & MVPs",
    "Project timeline & budget",
    "Online Store & Checkout",
  ],
};
