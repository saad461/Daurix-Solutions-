import React from "react";
import AboutClient from "./AboutClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the systems architects and engineers behind Daurix Solutions. Learn about our methodology and technical principles.",
};

export default function AboutPage() {
  return <AboutClient />;
}
