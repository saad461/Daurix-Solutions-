"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, ChevronUp, Layers } from "lucide-react";
import {
  calculateEstimate,
  estimateThirdPartyYearOne,
  getLocalizedEstimate,
  type EstimateInput,
  type PhasedSplit,
  type ReadinessItem,
  type ThirdPartyDomain,
  type ThirdPartyEmail,
  type ThirdPartyHosting,
} from "@/lib/pricing";
import { formatAmount, type CurrencyCode } from "@/lib/currency";

interface RunningCostEstimatorProps {
  currency: CurrencyCode;
}

export function RunningCostEstimator({ currency }: RunningCostEstimatorProps) {
  const [open, setOpen] = useState(false);
  const [domain, setDomain] = useState<ThirdPartyDomain>(
    currency === "PKR" ? "pk" : "com"
  );
  const [hosting, setHosting] = useState<ThirdPartyHosting>("free");
  const [email, setEmail] = useState<ThirdPartyEmail>("none");

  const result = useMemo(
    () => estimateThirdPartyYearOne({ domain, hosting, email }, currency),
    [domain, hosting, email, currency]
  );

  return (
    <div className="pt-3 border-t border-[#E2E8F0] print:hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 text-xs font-semibold text-[#0F172A] hover:text-[#334155] cursor-pointer py-1"
      >
        <span>Estimate Year-1 running costs</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {open && (
        <div className="mt-3 space-y-3 pt-3 border-t border-[#E2E8F0]">
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#475569] block">
              Domain
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "com", label: ".com" },
                  { id: "pk", label: ".pk / .com.pk" },
                  { id: "owned", label: "Owned" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={domain === opt.id}
                  onClick={() => setDomain(opt.id)}
                  className={`px-2 py-1.5 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    domain === opt.id
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#475569] block">
              Hosting / Storefront
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "free", label: "Free starter tier" },
                  { id: "pro", label: "Managed Pro" },
                  { id: "shopify", label: "Shopify Basic" },
                  { id: "owned", label: "Already owned" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={hosting === opt.id}
                  onClick={() => setHosting(opt.id)}
                  className={`px-2 py-1.5 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer truncate ${
                    hosting === opt.id
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#475569] block">
              Business email
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "none", label: "Use Gmail / existing" },
                  { id: "one", label: "1 custom inbox" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={email === opt.id}
                  onClick={() => setEmail(opt.id)}
                  className={`px-2 py-1.5 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer truncate ${
                    email === opt.id
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] divide-y divide-[#E2E8F0] text-[11px]">
            {result.lines.map((line) => (
              <div
                key={line.label}
                className="px-3 py-1.5 flex items-center justify-between gap-2"
              >
                <span className="text-[#475569] truncate">{line.label}</span>
                <span className="font-mono tabular-nums font-semibold text-[#0F172A] whitespace-nowrap">
                  {line.amount === 0
                    ? `${currency === "PKR" ? "Rs. 0" : "$0"}`
                    : `~${formatAmount(line.amount, currency)}`}
                </span>
              </div>
            ))}
            <div className="px-3 py-2 bg-white flex items-center justify-between gap-2 font-semibold text-[#0F172A]">
              <span>Approx. Year-1 total</span>
              <span className="font-mono tabular-nums whitespace-nowrap">
                {result.yearOneTotal === 0
                  ? currency === "PKR"
                    ? "Rs. 0"
                    : "$0"
                  : `~${formatAmount(result.yearOneTotal, currency)}/yr`}
              </span>
            </div>
          </div>

          <p className="text-[10px] text-[#64748B] leading-relaxed">
            Ballpark provider fees paid directly to third parties in your own name — not to Daurix. Actual renewal rates depend on the registrar or plan you pick.
          </p>
        </div>
      )}
    </div>
  );
}

interface ReadinessChecklistProps {
  items: ReadinessItem[];
  checkedIds: string[];
  onToggle: (id: string) => void;
}

export function ReadinessChecklist({
  items,
  checkedIds,
  onToggle,
}: ReadinessChecklistProps) {
  const readyCount = items.filter((i) => checkedIds.includes(i.id)).length;

  return (
    <div className="p-5 rounded-xl bg-white border border-[#CBD5E1] space-y-3 print:break-inside-avoid">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-sm font-bold text-[#0F172A]">
          What We&apos;ll Need From You
        </h3>
        <span className="font-mono tabular-nums text-[11px] font-semibold text-[#475569] whitespace-nowrap">
          {readyCount} of {items.length} ready
        </span>
      </div>
      <p className="text-[11px] text-[#64748B] leading-relaxed print:hidden">
        Tick what you already have — we&apos;ll include your readiness status in your WhatsApp or contact brief.
      </p>
      <ul className="space-y-1.5">
        {items.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => onToggle(item.id)}
                className="w-full py-1.5 px-2 -mx-2 rounded-lg hover:bg-[#F8FAFC] flex items-start gap-2.5 text-left text-xs transition-colors cursor-pointer"
              >
                <span
                  className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    checked
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-white border-[#94A3B8]"
                  }`}
                >
                  {checked && <Check size={11} />}
                </span>
                <span
                  className={
                    checked
                      ? "text-[#475569] line-through"
                      : "text-[#0F172A] font-medium"
                  }
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="text-[11px] text-[#475569] pt-1">
        {readyCount === items.length
          ? "You're all set for a smooth kickoff — ready whenever you confirm."
          : "Missing a few items? No problem — we help fill gaps right after kickoff."}
      </p>
    </div>
  );
}

interface PhasedSplitCardProps {
  split: PhasedSplit;
  fullStartingTotal: number;
  currency: CurrencyCode;
  onStartPhase1: (input: EstimateInput) => void;
  onCompareBoth: (phase1Input: EstimateInput) => void;
}

export function PhasedSplitCard({
  split,
  fullStartingTotal,
  currency,
  onStartPhase1,
  onCompareBoth,
}: PhasedSplitCardProps) {
  const [open, setOpen] = useState(false);

  const p1Est = useMemo(() => calculateEstimate(split.phase1Input), [split.phase1Input]);
  const p1Loc = useMemo(() => getLocalizedEstimate(p1Est, currency), [p1Est, currency]);
  const phase2Delta = Math.max(0, fullStartingTotal - p1Loc.startingTotal);
  if (phase2Delta <= 0) return null;

  return (
    <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden print:hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-5 py-4 bg-[#F8FAFC] hover:bg-[#F1F5F9] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Layers size={15} className="text-[#0F172A] shrink-0" />
          <div className="min-w-0">
            <span className="text-xs font-semibold text-[#0F172A] block truncate">
              Split into Phase 1 (now) &amp; Phase 2 (later)
            </span>
            <span className="text-[11px] text-[#475569] block truncate font-mono tabular-nums">
              Start at {formatAmount(p1Loc.startingTotal, currency)} · defer{" "}
              {formatAmount(phase2Delta, currency)} until after launch
            </span>
          </div>
        </div>
        {open ? (
          <ChevronUp size={15} className="text-[#475569] shrink-0" />
        ) : (
          <ChevronDown size={15} className="text-[#475569] shrink-0" />
        )}
      </button>

      {open && (
        <div className="p-5 space-y-4 border-t border-[#E2E8F0]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-[#0F172A]">
                  Phase 1 · Launch now
                </span>
                <span className="font-mono tabular-nums text-xs font-bold text-[#0F172A] whitespace-nowrap">
                  {formatAmount(p1Loc.startingTotal, currency)}+
                </span>
              </div>
              <p className="text-[11px] text-[#475569] font-mono tabular-nums">
                {p1Est.timeline} · 40% kickoff {formatAmount(p1Loc.milestones[0].amount, currency)}
              </p>
              <ul className="space-y-1.5 text-xs text-[#334155] pt-1">
                {split.phase1Items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <Check size={12} className="text-[#0F172A] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-white border border-[#E2E8F0] space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-[#475569]">
                  Phase 2 · Add later
                </span>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                  +{formatAmount(phase2Delta, currency)}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] font-mono tabular-nums">
                {split.phase2ExtraTimeline} · same codebase
              </p>
              <ul className="space-y-1.5 text-xs text-[#475569] pt-1">
                {split.phase2Items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span className="text-[#94A3B8]" aria-hidden="true">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onStartPhase1(split.phase1Input)}
              className="px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Start with Phase 1
            </button>
            <button
              type="button"
              onClick={() => onCompareBoth(split.phase1Input)}
              className="px-3.5 py-2 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Compare Phase 1 vs. Full
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
