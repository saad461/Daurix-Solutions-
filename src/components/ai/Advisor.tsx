"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X, ArrowRight, Cpu, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { processQuery } from "@/lib/advisor/engine";
import Link from "next/link";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  title?: string;
  suggestions?: string[];
  isCTA?: boolean;
  showPlannerLink?: boolean;
}

const INITIAL_MESSAGE: Message = {
  id: "initial",
  role: "assistant",
  text: "Hi there — I am the Daurix Project Advisor. Ask about website pricing, launch timelines, online stores, startup MVPs, or code ownership.",
  suggestions: [
    "Business Websites & MVPs",
    "Online Store & Checkout",
    "Project timeline & budget",
    "Hosting & Code Ownership",
  ],
};

export const Advisor = ({
  mode = "inline",
  isOpen,
  onClose,
}: {
  mode?: "inline" | "floating";
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const msgCounter = useRef(0);
  const expanded =
    mode === "floating" && isOpen !== undefined ? isOpen : isExpanded;

  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAnalyzing]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isAnalyzing) return;

    msgCounter.current += 1;
    const userMsg: Message = {
      id: `user-${msgCounter.current}`,
      role: "user",
      text: text.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsAnalyzing(true);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const result = processQuery(text);

    const lower = text.toLowerCase();
    const isPricingQuery =
      result.id.includes("pricing") ||
      lower.includes("cost") ||
      lower.includes("price") ||
      lower.includes("budget");

    msgCounter.current += 1;
    const assistantMsg: Message = {
      id: `assistant-${msgCounter.current}-${result.id}`,
      role: "assistant",
      title: result.title,
      text: result.response,
      suggestions: result.suggestions,
      isCTA: result.id === "fallback" || isPricingQuery,
      showPlannerLink: isPricingQuery,
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setIsAnalyzing(false);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  if (!expanded && mode === "inline") {
    return (
      <div className="p-6 md:p-8 rounded-2xl bg-[#1E293B] text-white border border-[#334155] space-y-4 shadow-[0_20px_44px_-20px_rgba(30,41,59,0.4)]">
        <div className="flex items-center gap-3">
          <Cpu className="text-[#E2E8F0]" size={20} />
          <h3 className="font-display text-lg font-bold">
            Quick Project Advisor
          </h3>
        </div>
        <p className="text-white/85 text-sm leading-relaxed">
          Have a quick question about website pricing, launch timelines, or how our process works? Ask here for instant answers.
        </p>
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="px-4 py-2.5 text-xs font-semibold bg-white text-[#1E293B] hover:bg-[#F8FAFC] rounded-lg transition-colors cursor-pointer min-h-[42px]"
        >
          Ask a Question
        </button>
      </div>
    );
  }

  if (mode === "floating" && !expanded) return null;

  return (
    <div
      className={cn(
        "bg-white text-[#0F172A] border border-[#CBD5E1] overflow-hidden flex flex-col shadow-[0_24px_56px_-16px_rgba(15,23,42,0.22)]",
        mode === "floating"
          ? "w-[calc(100vw-2rem)] sm:w-[360px] h-[480px] max-h-[65vh] rounded-2xl"
          : "h-[580px] rounded-2xl"
      )}
    >
      <div className="px-4 py-3.5 border-b border-[#334155] bg-[#1E293B] text-white flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-sm text-white">
            Project Advisor
          </h3>
          <p className="text-[11px] text-[#E2E8F0]">
            Pricing, Timeline &amp; Process Guide
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="Reset chat"
              className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg cursor-pointer min-w-[36px] min-h-[36px] inline-flex items-center justify-center"
            >
              <RotateCcw size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setIsExpanded(false);
              onClose?.();
            }}
            aria-label="Close Project Advisor"
            className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg cursor-pointer min-w-[36px] min-h-[36px] inline-flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        aria-live="polite"
        className="flex-1 overflow-y-auto p-4 space-y-5 scroll-smooth bg-[#F8FAFC]"
      >
        {messages.map((m) => (
          <div key={m.id} className="space-y-2.5">
            <div
              className={cn(
                "flex flex-col gap-1 max-w-[90%]",
                m.role === "user" ? "ml-auto items-end" : "items-start"
              )}
            >
              {m.title && (
                <span className="text-[11px] font-semibold text-[#0F172A]">
                  {m.title}
                </span>
              )}
              <div
                className={cn(
                  "p-3.5 rounded-xl text-[13px] leading-relaxed whitespace-pre-wrap",
                  m.role === "user"
                    ? "bg-[#0F172A] text-white"
                    : "bg-white text-[#0F172A] border border-[#CBD5E1]"
                )}
              >
                {m.text}
              </div>
            </div>

            {m.role === "assistant" && (
              <div className="space-y-2.5">
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSend(s)}
                        className="text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-white border border-[#CBD5E1] hover:border-[#0F172A] hover:bg-[#F8FAFC] transition-colors text-[#0F172A] hover:text-[#475569] cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {m.isCTA && (
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <Link
                      href="/contact"
                      onClick={() => {
                        setIsExpanded(false);
                        onClose?.();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Start a Project</span>
                      <ArrowRight size={12} />
                    </Link>
                    {m.showPlannerLink && (
                      <Link
                        href="/plan"
                        onClick={() => {
                          setIsExpanded(false);
                          onClose?.();
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Budget Planner</span>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {isAnalyzing && (
          <div className="text-xs text-[#475569] font-medium">
            Finding the best answer...
          </div>
        )}
      </div>

      <form
        onSubmit={onFormSubmit}
        className="p-3 border-t border-[#CBD5E1] bg-white"
      >
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about pricing, timelines, or websites..."
            aria-label="Ask a project question"
            disabled={isAnalyzing}
            className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg pl-3.5 pr-11 py-2.5 focus:border-[#0F172A] focus:bg-white outline-none text-base sm:text-xs text-[#0F172A] placeholder:text-[#94A3B8]"
          />
          <button
            type="submit"
            disabled={!input.trim() || isAnalyzing}
            aria-label="Send question"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#0F172A] hover:bg-[#334155] text-white rounded-md flex items-center justify-center disabled:opacity-35 transition-colors cursor-pointer"
          >
            <Send size={13} />
          </button>
        </div>
      </form>
    </div>
  );
};
