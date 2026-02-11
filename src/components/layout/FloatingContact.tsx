"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Mail, Calendar } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "+1234567890"; // Replace with real number or leave as placeholder for user

export const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-brand-charcoal border border-white/10 rounded-3xl p-6 shadow-2xl mb-2 w-72 backdrop-blur-xl"
          >
            <h4 className="font-bold font-montserrat mb-4 text-brand-offwhite">Connect with Us</h4>
            <div className="space-y-3">
              <Link
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                className="flex items-center gap-4 p-3 rounded-2xl bg-green-500/10 hover:bg-green-500/20 text-green-500 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold">WhatsApp</p>
                  <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Instant Reply</p>
                </div>
              </Link>

              <Link
                href="/contact"
                className="flex items-center gap-4 p-3 rounded-2xl bg-brand-blue/10 hover:bg-brand-blue/20 text-brand-blue transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold">Send Email</p>
                  <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">24h Response</p>
                </div>
              </Link>

              <Link
                href="#contact"
                className="flex items-center gap-4 p-3 rounded-2xl bg-brand-gray/50 hover:bg-brand-gray text-white transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold">Discovery Call</p>
                  <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Book a slot</p>
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group",
          isOpen ? "bg-brand-gray text-white rotate-90" : "bg-brand-blue text-white hover:scale-110"
        )}
      >
        {isOpen ? <X size={28} /> : (
          <div className="relative">
            <MessageCircle size={28} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-brand-blue animate-pulse" />
          </div>
        )}
      </button>
    </div>
  );
};
