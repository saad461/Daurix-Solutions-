export const siteConfig = {
  name: "Daurix Solutions",
  tagline: "Web Design & Software Studio",
  description:
    "Daurix Solutions builds fast business websites, high-converting online stores, and custom web apps for startups and growing brands.",
  email: "daurixsolutions@gmail.com",
  phone: "03406672221",
  phoneHref: "tel:03406672221",
  location: "Remote-First Practice · Global Delivery",
  baseUrl: process.env.APP_URL || "https://daurixsolutions.com",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  twitterHandle: "@daurixsolutions",
} as const;
