import React from "react";
import { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us | Daurix Solutions Philosophy & Team",
  description: "Learn about the founding vision of Daurix Solutions, our commitment to client success, and our core values of transparency and innovation.",
};

export default function AboutPage() {
  return <AboutClient />;
}
