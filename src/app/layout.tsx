import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ViewTransitions } from "next-view-transitions";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Daurix Solutions | Architecting Digital Excellence",
  description: "Daurix Solutions: Crafting Scalable Software & Innovative Web Experiences.",
  keywords: ["Software Development", "SaaS", "Digital Transformation", "Next.js", "AI Solutions"],
  authors: [{ name: "Daurix Solutions" }],
  openGraph: {
    title: "Daurix Solutions",
    description: "Architecting Digital Excellence.",
    url: "https://daurixsolutions.com",
    siteName: "Daurix Solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className="dark">
        <body className={`${inter.variable} ${montserrat.variable} antialiased bg-brand-charcoal text-brand-offwhite`}>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </body>
      </html>
    </ViewTransitions>
  );
}
