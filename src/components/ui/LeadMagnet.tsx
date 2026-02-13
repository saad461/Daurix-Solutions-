"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const LeadMagnet = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <div className="relative overflow-hidden bg-brand-blue rounded-[40px] p-8 md:p-16 text-white group">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-widest">
            <FileText size={14} /> Free Technical Resource
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat leading-tight">
            Download the <br />
            <span className="text-white/80">SaaS MVP Launchpad.</span>
          </h2>
          <p className="text-white/70 text-lg max-w-lg leading-relaxed">
            Get our exclusive 2025 checklist for startup founders. Learn how to architect,
            validate, and launch your MVP in 60 days or less.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            {[
              "Tech Stack Comparison",
              "Scalability Audit Checklist",
              "MVP Feature Triage",
              "Security Essentials"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-white" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full lg:w-[400px] bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
          <AnimatePresence mode="wait">
            {status !== "success" ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-white/60">
                    Where should we send it?
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="Enter your work email"
                    className="w-full px-6 py-4 bg-white text-gray-900 rounded-xl outline-none focus:ring-4 ring-white/20 transition-all font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-black hover:bg-black/80 text-white h-14 text-lg group"
                >
                  {status === "loading" ? "Sending..." : (
                    <span className="flex items-center justify-center gap-2">
                      Send me the Checklist <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
                <p className="text-[10px] text-white/50 text-center uppercase tracking-[0.1em]">
                  Privacy first. No spam, just technical value.
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={40} />
                </div>
                <h3 className="text-2xl font-bold">Check Your Inbox!</h3>
                <p className="text-white/70">
                  The SaaS MVP Launchpad is on its way. Get ready to build something remarkable.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-white/50 text-xs uppercase tracking-widest hover:text-white transition-colors"
                >
                  Didn&apos;t receive it? Try again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
