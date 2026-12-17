import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { ViewTransitions } from "next-view-transitions";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { siteConfig } from "@/lib/site-config";
import { getAbsoluteUrl } from "@/lib/seo";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Business Website Design",
    "Web Design Pakistan",
    "Online Store Development",
    "Online Store COD Pakistan",
    "Affordable Website Design Pakistan",
    "Startup MVP Studio",
    "Next.js Web Apps",
    "Custom Web Applications",
    siteConfig.name,
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  metadataBase: new URL(siteConfig.baseUrl),
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "Fast business websites, online stores (COD, local & global checkout), and custom web apps for brands in Pakistan and worldwide.",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "Fast business websites, online stores, and custom web apps built cleanly for growing brands.",
    creator: siteConfig.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.description,
  url: getAbsoluteUrl("/"),
  email: siteConfig.email,
  telephone: siteConfig.phone,
  areaServed: ["Pakistan", "Worldwide"],
  availableLanguage: ["English", "Urdu"],
  currenciesAccepted: "USD, PKR",
  priceRange: "$ - $$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
      >
        <body className="antialiased bg-white text-[#0F172A] selection:bg-[#0F172A] selection:text-white">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0F172A] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>
          <CurrencyProvider>
            <Navbar />
            <main id="main-content" className="min-h-screen">{children}</main>
            <Footer />
            <FloatingContact />
          </CurrencyProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
