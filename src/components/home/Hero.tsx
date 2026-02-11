"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-bold font-montserrat tracking-tight mb-6"
        >
          Architecting <br />
          <span className="text-brand-blue">Digital Excellence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-brand-offwhite/60 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Daurix Solutions: Crafting Scalable Software & <br className="hidden md:block" />
          Innovative Web Experiences for the modern enterprise.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <Link href="/contact" className="w-full md:w-auto">
            <Button size="lg" className="w-full">
              Start Your Project <ArrowRight size={20} />
            </Button>
          </Link>
          <Link href="/portfolio" className="w-full md:w-auto">
            <Button variant="outline" size="lg" className="w-full">
              View Portfolio
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
