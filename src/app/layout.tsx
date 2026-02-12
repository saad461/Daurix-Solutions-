import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { ViewTransitions } from "next-view-transitions";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Daurix Solutions | Architecting Digital Excellence",
    template: "%s | Daurix Solutions",
  },
  description: "Daurix Solutions is a premium software agency specializing in scalable SaaS, high-performance web applications, and AI-driven digital transformation for global enterprises.",
  keywords: ["Custom Software Development", "SaaS Engineering", "Next.js Agency", "AI Consultants", "Enterprise Web Apps", "Digital Transformation", "Daurix Solutions"],
  authors: [{ name: "Daurix Solutions" }],
  creator: "Daurix Solutions",
  metadataBase: new URL("https://daurixsolutions.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Daurix Solutions | Architecting Digital Excellence",
    description: "Crafting scalable software and immersive digital experiences for the modern enterprise.",
    url: "https://daurixsolutions.com",
    siteName: "Daurix Solutions",
    images: [
      {
        url: "/og-image.png", // User should provide this eventually
        width: 1200,
        height: 630,
        alt: "Daurix Solutions - Digital Excellence",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daurix Solutions | Architecting Digital Excellence",
    description: "Crafting scalable software and immersive digital experiences for the modern enterprise.",
    creator: "@daurixsolutions",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.variable} ${montserrat.variable} antialiased bg-white dark:bg-brand-charcoal text-gray-900 dark:text-brand-offwhite transition-colors duration-300`}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <FloatingContact />
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
