import React from "react";
import AboutClient from "./AboutClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the driving force behind Daurix Solutions. Learn about our journey, our philosophy of technical excellence, and our commitment to strategic partnership.",
};

export default function AboutPage() {
  return <AboutClient />;
}
