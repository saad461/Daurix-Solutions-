export const siteConfig = {
  name: "Daurix Solutions",
  tagline: "Web Design & Software Studio",
  description:
    "Fast business websites, online stores (COD, Safepay, PayFast, Stripe & Shopify), and web apps for startups and brands in Pakistan and worldwide.",
  email: "daurixsolutions@gmail.com",
  phone: "+92 340 6672221",
  phoneHref: "tel:+923406672221",
  whatsappNumber: "923406672221",
  location: "Pakistan & Worldwide · Remote Delivery",
  languages: "English & Urdu · PKT friendly",
  localPaymentMethods: [
    "Bank Transfer / Raast",
    "SadaPay / NayaPay",
    "JazzCash / EasyPaisa",
  ],
  internationalPaymentMethods: [
    "International Bank Transfer",
    "USD Invoicing",
  ],
  baseUrl: process.env.APP_URL || "https://daurixsolutions.com",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  twitterHandle: "@daurixsolutions",
} as const;

export function getWhatsAppHref(
  message = "Hi Daurix Solutions, I'd like to discuss a project."
): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
