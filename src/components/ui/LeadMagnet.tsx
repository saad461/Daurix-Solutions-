"use client";

import React, { useEffect, useState } from "react";
import { Check, ArrowRight, Printer, FileCheck, Copy } from "lucide-react";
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
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [showChecklist, setShowChecklist] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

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
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setStatus("loading");
    const response = await submitChecklistLead(trimmed, website);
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

  const completedCount = interactiveChecklistItems.reduce(
    (count, _, idx) => count + (checkedItems[idx] ? 1 : 0),
    0
  );
  const progressPercent = Math.round(
    (completedCount / interactiveChecklistItems.length) * 100
  );

  const handleCopyChecklist = async () => {
    const lines = [
      "Daurix Solutions — Website & MVP Launch Checklist",
      "",
      ...interactiveChecklistItems.map(
        (item, idx) => `[${checkedItems[idx] ? "x" : " "}] ${idx + 1}. ${item}`
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#1E293B] bg-arch-grid-navy text-white rounded-2xl p-6 sm:p-8 md:p-14 border border-[#334155] shadow-[0_24px_48px_-20px_rgba(30,41,59,0.4)] space-y-8 print:bg-white print:bg-none print:text-[#0F172A] print:border-0 print:rounded-none print:p-0 print:shadow-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center print:hidden">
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

        <div className="lg:col-span-5 bg-white text-[#0F172A] p-6 sm:p-7 rounded-xl border border-white/20 shadow-lg">
          {status !== "success" ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="lead-magnet-website">Website</label>
                <input
                  id="lead-magnet-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="lead-magnet-email"
                  className="text-xs font-semibold text-[#0F172A] block"
                >
                  Email Address
                </label>
                <input
                  id="lead-magnet-email"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  aria-invalid={Boolean(error)}
                  className="w-full px-4 py-3 bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] rounded-lg outline-none focus:border-[#0F172A] focus:bg-white text-base sm:text-sm placeholder:text-[#94A3B8]"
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
                  {status === "loading" ? "Opening Checklist..." : "Open Checklist"}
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
                <span>Checklist Ready</span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                Your interactive Launch Checklist is ready below—check off items, copy it to your notes, or print/save it as a PDF.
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
        <div className="bg-white text-[#0F172A] rounded-xl p-6 md:p-8 border border-[#CBD5E1] space-y-5 animate-panel-in print:border-0 print:rounded-none print:p-0 print:animate-none">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
            <div className="space-y-1">
              <p className="hidden print:block text-xs font-semibold text-[#475569]">
                Daurix Solutions · daurixsolutions@gmail.com
              </p>
              <h3 className="font-display text-lg md:text-xl font-bold text-[#0F172A]">
                Website &amp; MVP Pre-Launch Checklist
              </h3>
              <p className="text-xs text-[#475569] font-mono tabular-nums">
                {completedCount} of {interactiveChecklistItems.length} completed
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopyChecklist}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg text-[#0F172A] transition-colors cursor-pointer min-h-[38px]"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied!" : "Copy Checklist"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg text-[#0F172A] transition-colors cursor-pointer min-h-[38px]"
              >
                <Printer size={14} />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          <div
            className="h-1.5 w-full rounded-sm bg-[#E2E8F0] overflow-hidden print:hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#0F172A] transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          <ul className="space-y-3.5">
            {interactiveChecklistItems.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <li key={item}>
                  <label className="flex items-start gap-3 text-sm cursor-pointer select-none leading-relaxed">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(idx)}
                      className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#0F172A] shrink-0"
                    />
                    <span
                      className={
                        checked
                          ? "line-through text-[#64748B]"
                          : "text-[#0F172A]"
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
