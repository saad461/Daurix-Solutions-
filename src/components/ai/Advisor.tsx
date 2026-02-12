"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Send, Sparkles, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { getAdvisorResponse, ADVISOR_KNOWLEDGE, type AdvisorResponse } from "@/lib/advisor-data";
import Link from "next/link";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  suggestions?: string[];
  cta?: {
    text: string;
    url: string;
  };
}

export const Advisor = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: ADVISOR_KNOWLEDGE.welcome.text,
      suggestions: ADVISOR_KNOWLEDGE.welcome.suggestions,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking/typing delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const response = getAdvisorResponse(text);
    const assistantMsg: Message = {
      id: response.id + Date.now(),
      role: "assistant",
      text: response.text,
      suggestions: response.suggestions,
      cta: response.cta,
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  if (!isExpanded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="p-8 rounded-[32px] bg-gradient-to-br from-brand-blue/20 to-brand-charcoal border border-brand-blue/30 relative overflow-hidden group cursor-pointer"
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-bold font-montserrat">Talk to our Project Advisor</h3>
          </div>
          <p className="text-brand-offwhite/60 text-sm leading-relaxed mb-6">
            Get instant expert insights on your project requirements,
            tech stacks, and feasibility.
          </p>
          <Button variant="outline" className="group-hover:bg-brand-blue group-hover:text-white transition-colors">
            Start Consultation
          </Button>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-brand-blue/20 blur-[60px] rounded-full" />
      </motion.div>
    );
  }

  return (
    <motion.div
      layoutId="advisor"
      className="bg-brand-charcoal border border-white/10 rounded-[32px] overflow-hidden flex flex-col h-[600px] shadow-2xl"
    >
      {/* Header */}
      <div className="p-6 border-b border-white/5 bg-brand-gray/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center">
            <Bot className="text-white" size={18} />
          </div>
          <div>
            <h3 className="font-bold text-sm">Project Advisor</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Expert Online</span>
            </div>
          </div>
        </div>
        <button onClick={() => setIsExpanded(false)} className="text-white/40 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide scroll-smooth"
      >
        {messages.map((m) => (
          <div key={m.id} className="space-y-4">
            <div
              className={cn(
                "flex items-start gap-3 max-w-[85%]",
                m.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                m.role === "user" ? "bg-brand-blue" : "bg-brand-gray"
              )}>
                {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed",
                m.role === "user" ? "bg-brand-blue text-white rounded-tr-none" : "bg-brand-gray/40 text-brand-offwhite/90 rounded-tl-none border border-white/5"
              )}>
                {m.text}
              </div>
            </div>

            {/* Suggestions & CTA */}
            {m.role === "assistant" && (m.suggestions || m.cta) && (
              <div className="pl-11 space-y-3">
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {m.suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(s)}
                        className="text-[11px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-brand-blue/50 hover:bg-brand-blue/10 transition-all text-brand-offwhite/60 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
                {m.cta && (
                  <Link href={m.cta.url} className="inline-block">
                    <Button size="sm" variant="outline" className="text-[11px] h-8 gap-2 border-brand-blue/30 text-brand-blue hover:bg-brand-blue hover:text-white">
                      {m.cta.text} <ArrowRight size={12} />
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-brand-gray rounded-full flex items-center justify-center">
              <Bot size={14} />
            </div>
            <div className="p-4 rounded-2xl bg-brand-gray/40 border border-white/5">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-brand-blue/40 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-brand-blue/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-brand-blue/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onFormSubmit} className="p-6 border-t border-white/5 bg-brand-gray/10">
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your vision..."
            disabled={isTyping}
            className="w-full bg-brand-charcoal border border-white/10 rounded-2xl pl-4 pr-12 py-3 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all text-sm"
          />
          <button
            type="submit"
            disabled={!input || isTyping}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-blue text-white rounded-xl flex items-center justify-center disabled:opacity-50 hover:bg-brand-blue/80 transition-all"
          >
            <Send size={14} />
          </button>
        </div>
        <p className="text-[10px] text-center text-brand-offwhite/30 mt-4 uppercase tracking-widest font-bold">
          Daurix Intelligent Advisor Engine
        </p>
      </form>
    </motion.div>
  );
};
