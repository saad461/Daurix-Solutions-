import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import AboutClient from "./AboutClient";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  ogTitle: "About Daurix Solutions",
  description:
    "A direct, builder-led web design and software studio in Pakistan helping founders and brands locally and worldwide launch fast sites and web apps.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutClient />;
}
