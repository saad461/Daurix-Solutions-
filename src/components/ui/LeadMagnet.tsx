"use client";

import React, { useEffect, useState } from "react";
import { Check, ArrowRight, Printer, FileCheck } from "lucide-react";
import { submitChecklistLead } from "@/app/services/actions";

const STORAGE_KEY = "daurix_launch_checklist_v1";

const checklistTopics = [
  "Picking the Right Tech Stack",
  "Speed & Mobile Checklist",
  "Must-Have vs. Nice-to-Have Features",
  "Domain, SSL & Launch Basics",
];

const interactiveChecklistItems = [
  "Write down your main goal in one sentence (leads, online sales, or SaaS sign-ups).",
  "List the 3–5 must-have pages or features for Version 1 (save extras for later).",
  "Prepare your logo, brand colors, and 2–3 example websites whose style you like.",
  "Verify every screen works cleanly on mobile phones before desktop polish.",
  "Confirm domain ownership, SSL certificate, and contact form email delivery.",
];

export const LeadMagnet = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [showChecklist, setShowChecklist] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        const parsed = JSON.parse(saved) as {
          unlocked?: boolean;
          checkedItems?: Record<number, boolean>;
        };
        if (parsed.unlocked) {
          setStatus("success");
          setShowChecklist(true);
        }
        if (parsed.checkedItems) {
          setCheckedItems(parsed.checkedItems);
        }
      } catch {
        // Ignore storage read errors
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const persistState = (unlocked: boolean, items: Record<number, boolean>) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ unlocked, checkedItems: items })
      );
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setError("Please enter a valid work email address.");
      return;
    }

    setError("");
    setStatus("loading");
    const response = await submitChecklistLead(trimmed);
    if (!response.success) {
      setStatus("idle");
      setError(response.message);
      return;
    }

    setStatus("success");
    setShowChecklist(true);
    setEmail("");
    persistState(true, checkedItems);
  };

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      persistState(status === "success", next);
      return next;
    });
  };

  return (
    <div className="bg-[#1E293B] bg-arch-grid-navy text-white rounded-2xl p-8 md:p-14 border border-[#334155] shadow-[0_24px_48px_-20px_rgba(30,41,59,0.4)] space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#E2E8F0]">
            Free Launch Guide · 2026 Edition
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
            The Website &amp; MVP Launch Checklist.
          </h2>
          <p className="text-white/85 text-sm md:text-base max-w-xl leading-relaxed">
            Our simple checklist for founders and business owners—everything you should prepare before launching a website, online store, or Version 1 app.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {checklistTopics.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-white/95">
                <Check size={15} className="text-[#E2E8F0] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 bg-white text-[#0F172A] p-7 rounded-xl border border-white/20 shadow-lg">
          {status !== "success" ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="lead-magnet-email"
                  className="text-xs font-semibold text-[#0F172A] block"
                >
                  Work Email Address
                </label>
                <input
                  id="lead-magnet-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  aria-invalid={Boolean(error)}
                  className="w-full px-4 py-3 bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] rounded-lg outline-none focus:border-[#0F172A] focus:bg-white text-sm placeholder:text-[#94A3B8]"
                />
                {error && (
                  <p className="text-xs text-red-600" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3 px-5 bg-[#0F172A] hover:bg-[#334155] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[46px] cursor-pointer disabled:opacity-50"
              >
                <span>
                  {status === "loading" ? "Opening Checklist..." : "Unlock Checklist"}
                </span>
                {status !== "loading" && <ArrowRight size={15} />}
              </button>

              <p className="text-xs text-[#64748B]">
                Instant on-screen checklist. No spam drip campaigns.
              </p>
            </form>
          ) : (
            <div className="py-2 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                <Check size={18} />
                <span>Checklist Unlocked</span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                Your interactive Launch Checklist is ready below—check off items or print/save it as a PDF.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowChecklist((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0F172A] hover:bg-[#334155] text-white rounded-lg transition-colors cursor-pointer"
                >
                  <FileCheck size={14} />
                  <span>{showChecklist ? "Hide Checklist" : "View Checklist"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setShowChecklist(false);
                    persistState(false, checkedItems);
                  }}
                  className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer"
                >
                  Use another email
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showChecklist && (
        <div className="bg-white text-[#0F172A] rounded-xl p-6 md:p-8 border border-[#CBD5E1] space-y-5 animate-panel-in">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Pre-Launch Checklist (Interactive)
              </h3>
              <p className="text-xs text-[#475569]">
                Tick off each item as you prepare for kickoff.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg text-[#0F172A] transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <ul className="space-y-3">
            {interactiveChecklistItems.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <li key={item}>
                  <label className="flex items-start gap-3 text-sm cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(idx)}
                      className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#0F172A]"
                    />
                    <span
                      className={
                        checked ? "line-through text-[#94A3B8]" : "text-[#0F172A]"
                      }
                    >
                      {item}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
