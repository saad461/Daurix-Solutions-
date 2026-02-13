"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, User, Send, X, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { processQuery } from "@/lib/advisor/engine";
import Link from "next/link";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  title?: string;
  intents?: string[];
  suggestions?: string[];
  isCTA?: boolean;
}

export const Advisor = ({ mode = "inline", isOpen, onClose }: { mode?: "inline" | "floating"; isOpen?: boolean; onClose?: () => void }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const msgCounter = useRef(0);

  // Sync internal expansion with external isOpen for floating mode
  useEffect(() => {
    if (mode === "floating" && isOpen !== undefined) {
      setIsExpanded(isOpen);
    }
  }, [isOpen, mode]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      role: "assistant",
      text: "Hello, I am the Daurix Solutions AI Expert. I specialize in architecting complex digital ecosystems. My knowledge base includes multi-tenant SaaS, high-performance E-commerce, and bespoke enterprise systems. I provide professional architectural roadmaps for your software vision. What are we architecting today?",
      suggestions: ["Build an Enterprise SaaS", "High-Performance E-commerce", "AI & RAG Integration", "Fintech Grade Security"],
    },
  ]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAnalyzing]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    msgCounter.current += 1;
    const userMsg: Message = {
      id: `user-${msgCounter.current}`,
      role: "user",
      text: text.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsAnalyzing(true);

    // Simulated high-end analysis delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const result = processQuery(text);

    msgCounter.current += 1;
    const assistantMsg: Message = {
      id: `assistant-${msgCounter.current}-${result.id}`,
      role: "assistant",
      title: result.title,
      text: result.response,
      intents: result.intentsDetected,
      suggestions: result.suggestions,
      isCTA: result.id === "fallback" || text.toLowerCase().includes("cost") || text.toLowerCase().includes("price"),
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsAnalyzing(false);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  if (!isExpanded && mode === "inline") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="p-8 rounded-[32px] bg-gradient-to-br from-brand-blue/20 to-brand-charcoal border border-brand-blue/30 relative overflow-hidden group cursor-pointer"
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,122,255,0.4)]">
              <Cpu className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-bold font-montserrat">Consult our Technical Advisor</h3>
          </div>
          <p className="text-brand-offwhite/60 text-sm leading-relaxed mb-6">
            Get proprietary architectural insights and strategic technology roadmaps instantly.
          </p>
          <Button variant="outline" className="group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
            Start Consultation
          </Button>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-brand-blue/10 blur-[60px] rounded-full" />
      </motion.div>
    );
  }

  if (mode === "floating" && !isExpanded) return null;

  return (
    <motion.div
      layoutId={mode === "inline" ? "advisor" : undefined}
      initial={mode === "floating" ? { opacity: 0, y: 20, scale: 0.95 } : undefined}
      animate={mode === "floating" ? { opacity: 1, y: 0, scale: 1 } : undefined}
      exit={mode === "floating" ? { opacity: 0, y: 20, scale: 0.95 } : undefined}
      className={cn(
        "bg-brand-charcoal border-white/10 overflow-hidden flex flex-col shadow-2xl relative",
        mode === "floating"
          ? "w-[92vw] sm:w-[380px] h-[600px] max-h-[80vh] rounded-[24px] border"
          : "h-[650px] rounded-[32px] border"
      )}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/5 bg-brand-gray/20 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center shadow-lg shadow-brand-blue/20">
            <ShieldCheck className="text-white" size={18} />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">Technical Advisor</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Daurix Proprietary Engine</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setIsExpanded(false);
            onClose?.();
          }}
          className="text-white/40 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide scroll-smooth"
      >
        {messages.map((m) => (
          <div key={m.id} className="space-y-4">
            <div
              className={cn(
                "flex items-start gap-3 max-w-[90%]",
                m.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                m.role === "user" ? "bg-brand-blue" : "bg-brand-gray/80"
              )}>
                {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className="space-y-2 max-w-[85%]">
                {m.title && (
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-blue/80 ml-1">
                    {m.title}
                  </span>
                )}
                <div className={cn(
                  "p-5 rounded-2xl text-sm leading-relaxed shadow-lg whitespace-pre-wrap",
                  m.role === "user"
                    ? "bg-brand-blue text-white rounded-tr-none"
                    : "bg-brand-gray/30 text-brand-offwhite/90 rounded-tl-none border border-white/5 backdrop-blur-sm"
                )}>
                  {m.text}
                </div>
              </div>
            </div>

            {/* Intents, Suggestions & CTA */}
            {m.role === "assistant" && (
              <div className="pl-11 space-y-4">
                {m.intents && m.intents.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {m.intents.map((intent, i) => (
                      <span key={i} className="text-[9px] font-bold px-2 py-1 rounded bg-brand-blue/10 border border-brand-blue/20 text-brand-blue uppercase tracking-tighter">
                        Intent: {intent}
                      </span>
                    ))}
                  </div>
                )}

                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {m.suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(s)}
                        className="text-[11px] px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-brand-blue/40 hover:bg-brand-blue/5 transition-all duration-300 text-brand-offwhite/50 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {m.isCTA && (
                  <div className="pt-2">
                    <Link href="/contact">
                      <Button size="sm" className="bg-brand-blue hover:bg-brand-blue/80 text-white rounded-full px-6 shadow-lg shadow-brand-blue/20 text-[11px] h-9 gap-2">
                        Get Bespoke Architecture Proposal <ArrowRight size={14} />
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {isAnalyzing && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-brand-gray rounded-full flex items-center justify-center">
              <Bot size={14} />
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-brand-blue font-bold uppercase animate-pulse">Analyzing project architecture...</span>
              </div>
              <div className="p-5 rounded-2xl bg-brand-gray/20 border border-white/5 w-[120px]">
                <div className="flex gap-1.5 justify-center">
                  <span className="w-1.5 h-1.5 bg-brand-blue/60 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-brand-blue/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-brand-blue/60 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onFormSubmit} className="p-6 border-t border-white/5 bg-brand-gray/10 backdrop-blur-md">
        <div className="relative group">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your vision (e.g., Enterprise SaaS, Luxury E-commerce)..."
            disabled={isAnalyzing}
            className="w-full bg-brand-charcoal/50 border border-white/10 rounded-2xl pl-5 pr-14 py-4 focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all text-sm placeholder:text-white/20"
          />
          <button
            type="submit"
            disabled={!input || isAnalyzing}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-blue text-white rounded-xl flex items-center justify-center disabled:opacity-30 disabled:grayscale hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between mt-4 px-1">
          <span className="text-[9px] text-brand-offwhite/20 uppercase tracking-[0.3em] font-bold">
            Strategic Success by Daurix
          </span>
          <span className="text-[9px] text-brand-blue/40 font-bold">
            Free Technical Resource
          </span>
        </div>
      </form>
    </motion.div>
  );
};
