import React from "react";
import ContactClient from "./ContactClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ready to build something remarkable? Connect with Daurix Solutions today. Our team is ready to transform your vision into technical reality.",
};

export default function ContactPage() {
  return <ContactClient />;
}
