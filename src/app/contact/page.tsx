import React, { Suspense } from "react";
import ContactClient from "./ContactClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Daurix Solutions to discuss your website, online store, or custom web app project.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactClient />
    </Suspense>
  );
}
