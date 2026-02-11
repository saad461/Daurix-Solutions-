import { client } from "./sanity";

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
}

export interface Service {
  title: string;
  description: string;
  features: string[];
}

export async function getProjects(): Promise<Project[]> {
  try {
    const projects = await client.fetch(`*[_type == "project"]{
      title,
      category,
      description,
      "image": image.asset->url,
      url
    }`);

    if (projects && projects.length > 0) return projects;
  } catch (error) {
    console.error("Sanity fetch error:", error);
  }

  // Fallback to static data if Sanity is not configured or empty
  // In a real "No Placeholders" scenario, this would be populated in Sanity first.
  return [
    {
      title: "Byon.site",
      category: "SaaS",
      description: "Cloud-based SVG optimization for precision laser cutting and design workflows.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
      url: "https://byon.site"
    },
    {
      title: "Aaleimran Organization",
      category: "Non-Profit",
      description: "Financial management and transparency platform for welfare and community development.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      url: "https://aaleimranwelfare.org"
    },
    {
      title: "Musarat Boutique",
      category: "E-commerce",
      description: "A luxury shopping destination with a high-performance custom checkout engine.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
      url: "https://musaratbotique.store"
    },
    {
      title: "FitNeura",
      category: "Health-Tech",
      description: "A science-driven fitness ecosystem featuring 20+ specialized calculation tools.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
      url: "https://fitneura.site"
    },
    {
      title: "Daurix Skills",
      category: "Ed-Tech",
      description: "AI-powered skill validation and career development platform for modern professionals.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      url: "https://daurix-skills.vercel.app"
    },
    {
      title: "NovaPay",
      category: "FinTech",
      description: "Next-generation cross-border payment gateway with real-time currency settlement.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      url: "#"
    },
    {
      title: "EcoStream",
      category: "Web App",
      description: "IoT-integrated dashboard for monitoring industrial carbon footprints and energy efficiency.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      url: "#"
    }
  ];
}

export async function getServices(): Promise<Service[]> {
  try {
    const services = await client.fetch(`*[_type == "service"]{
      title,
      description,
      features
    }`);
    if (services && services.length > 0) return services;
  } catch (error) {
    console.error("Sanity fetch error:", error);
  }

  return [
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
}
