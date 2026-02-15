"use client";

import React, { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Mail, Linkedin, Github, Twitter, MapPin, Send, CheckCircle2, Phone } from "lucide-react";
import { Advisor } from "@/components/ai/Advisor";
import { submitContactForm } from "./actions";

export default function ContactClient() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await submitContactForm(formData);
      setResult(response);
    });
  }

  return (
    <div>
      {/* Hero */}
      <Section className="text-center pt-24 md:pt-32 pb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6 font-montserrat"
        >
          Connect <span className="text-brand-blue">With Us.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-brand-offwhite/60 text-lg max-w-2xl mx-auto"
        >
          We&apos;re eager to hear about your next big idea. Our team is ready to
          transform your vision into technical reality.
        </motion.p>
      </Section>

      <Section className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-gray/10 p-8 md:p-12 rounded-[32px] border border-white/5"
          >
            {result?.success ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                <p className="text-brand-offwhite/60 leading-relaxed mb-8">
                  {result.message}
                </p>
                <Button onClick={() => setResult(null)} variant="outline">Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-offwhite/60 ml-1">Full Name</label>
                    <input
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-offwhite/60 ml-1">Email Address</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-offwhite/60 ml-1">Company (Optional)</label>
                    <input
                      name="company"
                      type="text"
                      placeholder="Acme Corp"
                      className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-offwhite/60 ml-1">Phone (Optional)</label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-offwhite/60 ml-1">How did you hear about us?</label>
                  <select name="source" className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all appearance-none">
                    <option>LinkedIn</option>
                    <option>Google Search</option>
                    <option>Referral</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-offwhite/60 ml-1">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-brand-charcoal border border-white/10 rounded-xl px-4 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all resize-none"
                    required
                  />
                </div>

                <Button size="lg" className="w-full group" disabled={isPending}>
                  {isPending ? "Sending..." : (
                    <>
                      Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & AI Advisor */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold mb-6 font-montserrat">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:info@daurixsolutions.com" className="flex items-center gap-4 text-brand-offwhite/60 hover:text-brand-blue transition-colors group">
                    <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center group-hover:bg-brand-blue/20">
                      <Mail size={20} className="text-brand-blue" />
                    </div>
                    info@daurixsolutions.com
                  </a>
                  <a href="tel:+17039878099" className="flex items-center gap-4 text-brand-offwhite/60 hover:text-brand-blue transition-colors group">
                    <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center group-hover:bg-brand-blue/20">
                      <Phone size={20} className="text-brand-blue" />
                    </div>
                    +1 (703) 987-8099
                  </a>
                  <div className="flex items-center gap-4 text-brand-offwhite/60">
                    <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                      <MapPin size={20} className="text-brand-blue" />
                    </div>
                    Remote-First Agency | Serving Global Clients
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 font-montserrat">Follow Our Journey</h3>
                <div className="flex gap-4">
                  {[
                    { icon: <Linkedin size={20} />, href: "#" },
                    { icon: <Github size={20} />, href: "#" },
                    { icon: <Twitter size={20} />, href: "#" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-blue/20 hover:border-brand-blue transition-all"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* AI Advisor Preview / Integration */}
            <Advisor />
          </div>
        </div>
      </Section>
    </div>
  );
}
