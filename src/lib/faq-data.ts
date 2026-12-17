import {
  USD_TO_PKR_RATE,
  formatPrice,
  formatPriceRange,
  type CurrencyCode,
} from "@/lib/currency";
import { siteConfig } from "@/lib/site-config";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export function getServiceFaqs(currency: CurrencyCode = "USD"): ServiceFaqItem[] {
  const starterPrice = formatPrice(60, currency);
  const domainRange = formatPriceRange(10, 15, currency, true);

  return [
    {
      question: "How do payments and milestones work?",
      answer:
        "We keep billing simple and low-risk: typically 40% to kick off, 30% when you approve the working preview, and the final 30% once your website or app goes live.",
    },
    {
      question: "Can I pay in PKR from Pakistan?",
      answer: `Yes. You can switch the site to PKR anytime for approximate pricing (1 USD = Rs. ${USD_TO_PKR_RATE}, rounded to the nearest Rs. 500), and we lock your exact quote in your chosen currency before starting. For Pakistan we accept ${siteConfig.localPaymentMethods.join(", ")}. For international clients we offer ${siteConfig.internationalPaymentMethods.join(" and ")}. Account details are shared privately once confirmed.`,
    },
    {
      question: "Do you support Cash on Delivery (COD) and Pakistani payment gateways?",
      answer:
        "Yes. Alongside Stripe and Shopify for international brands, we build Pakistani online stores with Cash on Delivery (COD), WhatsApp ordering, and local gateways such as Safepay, PayFast, and JazzCash/EasyPaisa.",
    },
    {
      question: "Do I own 100% of my website, domain, and code?",
      answer:
        "Yes, always. Your domain, hosting account, and full source code are set up under your ownership. You are never locked into monthly agency retainers.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "A starter business website usually launches in 1–2 weeks. Online stores take 2–4 weeks, and custom Version 1 web apps or MVPs typically launch in 3–6 weeks.",
    },
    {
      question: "What happens if I need updates or help after launch?",
      answer:
        "Every launch includes free bug-fix support (14 days on Websites and Online Stores, 21 days on Startup MVPs) plus a short walkthrough. After that, you can manage content yourself or reach out anytime for new features.",
    },
    {
      question: "Do I pay separately for my domain and hosting?",
      answer: `We set up your domain, hosting, and automatic SSL free of charge during launch, registered directly in your own name with zero markup from us. You only pay the actual provider cost — typically ~${domainRange}/year for a .com domain (or standard PKNIC registration fees for .pk / .com.pk domains, usually billed per 2-year cycle), while most sites run smoothly on Vercel's free starter hosting tier.`,
    },
    {
      question: "How many revisions are included?",
      answer:
        "Starter Websites and Online Stores include 2 focused rounds of revisions on your live preview link before launch, and Startup MVPs include 3 rounds. We share previews early so you can request layout, wording, or styling tweaks before going live.",
    },
    {
      question: `Can I start with the ${starterPrice} website and add features later?`,
      answer:
        "Yes. Because we write clean, modular React and Next.js code from day one, you can launch with a focused Starter Website now and later add extra pages, a blog, an online store, user logins, or AI tools without rebuilding from scratch.",
    },
    {
      question: "Can you redesign or fix my existing website?",
      answer: `Yes. We keep your existing domain, brand identity, and important content intact while upgrading page speed, design clarity, and mobile experience. Full visual refreshes start at ${starterPrice} depending on size and features.`,
    },
  ];
}
