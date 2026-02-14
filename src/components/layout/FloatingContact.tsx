"use client";

import React, { useState, useEffect } from "react";
import { Link } from "next-view-transitions";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Calendar, X, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { Advisor } from "@/components/ai/Advisor";

const WHATSAPP_NUMBER = "447546684074";

export const FloatingContact = () => {
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false);
  const [isBookHovered, setIsBookHovered] = useState(false);
  const [showCyclicTooltips, setShowCyclicTooltips] = useState(false);

  // Synchronized cyclic tooltip logic
  useEffect(() => {
    // 3 seconds off, 2 seconds on = 5 second cycle
    const interval = setInterval(() => {
      setShowCyclicTooltips(true);
      setTimeout(() => setShowCyclicTooltips(false), 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[100] flex flex-col items-end gap-3 sm:gap-4 pointer-events-none">

      <div className="flex flex-col gap-4 pointer-events-auto">

        {/* 1. WhatsApp Button (Big) */}
        <div className="relative group">
           <AnimatePresence>
            {(showCyclicTooltips || isWhatsAppHovered) && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.8 }}
                className="absolute right-20 top-1/2 -translate-y-1/2 bg-green-500 text-white px-4 py-2 rounded-2xl text-[11px] font-extrabold whitespace-nowrap shadow-[0_10px_30px_rgba(34,197,94,0.4)] z-50"
              >
                Hey! Chat with us 👋
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-green-500" />
              </motion.div>
            )}
          </AnimatePresence>

          <Link
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            aria-label="Chat on WhatsApp"
            onMouseEnter={() => setIsWhatsAppHovered(true)}
            onMouseLeave={() => setIsWhatsAppHovered(false)}
            className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-[0_15px_35px_rgba(34,197,94,0.35)] relative transition-all duration-500 hover:scale-110 active:scale-95 group"
          >
            <motion.div
              animate={{
                rotate: [0, -8, 8, -8, 8, 0],
                scale: [1, 1.05, 1, 1.05, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 4,
              }}
            >
              <Phone size={28} strokeWidth={2.5} />
            </motion.div>
            <span className="absolute inset-0 rounded-full border-4 border-green-400 animate-ping opacity-20 pointer-events-none" />
          </Link>
        </div>

        {/* 2. AI Advisor Toggle (Big) */}
        <div className="relative group">
          <AnimatePresence>
            {isAdvisorOpen && (
              <div className="absolute bottom-0 right-0 pointer-events-none">
                <div className="absolute bottom-[80px] right-0 pointer-events-auto">
                   <Advisor mode="floating" isOpen={isAdvisorOpen} onClose={() => setIsAdvisorOpen(false)} />
                </div>
              </div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsAdvisorOpen(!isAdvisorOpen)}
            aria-label="Ask AI Advisor"
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 relative overflow-hidden",
              isAdvisorOpen
                ? "bg-brand-charcoal border border-white/20 text-white rotate-90"
                : "bg-brand-blue text-white hover:shadow-[0_15px_35px_rgba(0,122,255,0.4)] hover:scale-110"
            )}
          >
            {isAdvisorOpen ? <X size={28} /> : (
              <div className="relative">
                <Bot size={28} strokeWidth={2.5} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-brand-blue animate-pulse" />
              </div>
            )}
          </button>

          <AnimatePresence>
            {!isAdvisorOpen && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute right-20 top-1/2 -translate-y-1/2 bg-brand-blue text-white px-4 py-2 rounded-2xl text-[11px] font-extrabold uppercase tracking-widest whitespace-nowrap opacity-0 pointer-events-none shadow-xl"
              >
                AI Advisor
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-brand-blue" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Email Link (Small) */}
        <Link
          href="/contact"
          aria-label="Send Email"
          className="w-12 h-12 rounded-full bg-brand-charcoal border border-white/10 text-brand-blue flex items-center justify-center shadow-xl hover:bg-brand-blue hover:text-white transition-all self-end mr-2 group relative"
        >
          <Mail size={20} />
          <span className="absolute right-16 px-3 py-1 bg-brand-charcoal border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Email Us
          </span>
        </Link>

        {/* 4. Discovery Call Button (Smallest / Bottom-most position) */}
        <div className="relative group self-end mr-3">
          <Link
            href="/contact"
            aria-label="Book Discovery Call"
            onMouseEnter={() => setIsBookHovered(true)}
            onMouseLeave={() => setIsBookHovered(false)}
            className="w-10 h-10 rounded-full bg-brand-gray/20 border border-white/10 text-white flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 hover:border-brand-blue group"
          >
            <Calendar size={18} strokeWidth={2} />
            <div className="absolute inset-0 rounded-full bg-brand-blue/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <AnimatePresence>
            {(showCyclicTooltips || isBookHovered) && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.8 }}
                className="absolute right-14 top-1/2 -translate-y-1/2 bg-white text-brand-charcoal px-4 py-2 rounded-2xl text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap shadow-2xl z-50"
              >
                Schedule Discovery Call
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
    </>
  );
};
