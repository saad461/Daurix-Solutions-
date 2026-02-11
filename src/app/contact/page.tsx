import React from "react";
import { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Start Your Project with Daurix Solutions",
  description: "Connect with our team to discuss your next big idea. We're eager to hear about your vision and transform it into technical reality.",
};

export default function ContactPage() {
  return <ContactClient />;
}
