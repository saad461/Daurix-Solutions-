"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  FEATURE_OPTIONS,
  PROJECT_TYPES,
  buildScopeForBudget,
  type EstimateInput,
  type FeatureId,
  type ProjectTypeId,
} from "@/lib/pricing";
import { formatAmount, formatRangeAmounts, type CurrencyCode } from "@/lib/currency";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";

const SORTED_TYPES = [...PROJECT_TYPES].sort((a, b) => a.basePrice - b.basePrice);

const BUDGET_PRESETS: Record<CurrencyCode, number[]> = {
  USD: [100, 200, 350, 600],
  PKR: [25000, 50000, 90000, 160000],
};

interface ReverseBudgetPanelProps {
  currency: CurrencyCode;
  onApply: (input: EstimateInput, jumpToResult: boolean) => void;
}

export function ReverseBudgetPanel({ currency, onApply }: ReverseBudgetPanelProps) {
  const [goal, setGoal] = useState<ProjectTypeId | "auto">("auto");
  const [rawBudgetUsd, setRawBudgetUsd] = useState("200");
  const [rawBudgetPkr, setRawBudgetPkr] = useState("50000");
  const [priorities, setPriorities] = useState<FeatureId[]>([]);

  const rawValue = currency === "PKR" ? rawBudgetPkr : rawBudgetUsd;
  const setRawValue = currency === "PKR" ? setRawBudgetPkr : setRawBudgetUsd;
  const numericBudget = parseInt(rawValue.replace(/[^\d]/g, ""), 10) || 0;

  const togglePriority = (id: FeatureId) => {
    setPriorities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const fit = useMemo(
    () => buildScopeForBudget(numericBudget, currency, goal, priorities),
    [numericBudget, currency, goal, priorities]
  );

  return (
    <div className="space-y-7 animate-panel-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs font-semibold text-[#0F172A]">
              Reverse Planner
            </span>
            <CurrencyToggle />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
            Build the best plan for your budget
          </h2>
          <p className="text-sm text-[#475569] mt-1 max-w-xl">
            Enter your starting cap and optional goal — we&apos;ll assemble the strongest scope that fits today and put extras into Phase 2.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label
            htmlFor="reverse-budget-input"
            className="block text-xs font-semibold text-[#0F172A]"
          >
            01. Maximum starting budget ({currency})
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-[#475569] pointer-events-none">
              {currency === "PKR" ? "Rs." : "$"}
            </span>
            <input
              id="reverse-budget-input"
              type="text"
              inputMode="numeric"
              value={rawValue}
              onChange={(e) => setRawValue(e.target.value.replace(/[^\d,]/g, "").slice(0, 10))}
              placeholder={currency === "PKR" ? "50000" : "200"}
              className={`w-full py-3 pr-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#0F172A] focus:bg-white outline-none font-mono tabular-nums text-lg font-bold text-[#0F172A] ${
                currency === "PKR" ? "pl-12" : "pl-8"
              }`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {BUDGET_PRESETS[currency].map((amt) => {
              const active = numericBudget === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRawValue(String(amt))}
                  className={`px-3 py-1.5 rounded-lg border font-mono tabular-nums text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                    active
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {formatAmount(amt, currency)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <span className="block text-xs font-semibold text-[#0F172A]">
            02. Preferred goal (optional)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={goal === "auto"}
              onClick={() => setGoal("auto")}
              className={`col-span-2 px-3 py-2.5 rounded-lg border text-left text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
                goal === "auto"
                  ? "bg-[#0F172A] border-[#0F172A] text-white"
                  : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
              }`}
            >
              Recommend the strongest fit for my budget
            </button>
            {SORTED_TYPES.map((t) => {
              const active = goal === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGoal(t.id)}
                  className={`px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-colors cursor-pointer truncate min-h-[38px] ${
                    active
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {t.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-xs font-semibold text-[#0F172A]">
          03. Priority add-ons to try fitting first (optional)
        </span>
        <div className="flex flex-wrap gap-2">
          {FEATURE_OPTIONS.map((f) => {
            const active = priorities.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => togglePriority(f.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                  active
                    ? "bg-[#0F172A] border-[#0F172A] text-white"
                    : "bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                }`}
              >
                {active && <Check size={12} />}
                <span>{f.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] overflow-hidden">
        <div className="px-5 py-4 bg-[#1E293B] text-white flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] text-[#CBD5E1] font-medium">
              {fit.status === "below-starter"
                ? "Below Starter Minimum"
                : fit.status === "phased"
                  ? "Smart Phase 1 Fit"
                  : "Fits Inside Your Budget"}
            </p>
            <h3 className="font-display text-lg font-bold">{fit.headline}</h3>
          </div>
          <span className="font-mono tabular-nums text-base font-bold whitespace-nowrap">
            {formatRangeAmounts(fit.localized.min, fit.localized.max, currency, true)}
          </span>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-[#334155] leading-relaxed">{fit.note}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-white border border-[#E2E8F0] space-y-2">
              <p className="text-[11px] font-semibold text-[#0F172A]">
                {fit.status === "phased" ? "Phase 1 · Fits now" : "Included in this plan"}
              </p>
              <ul className="space-y-1.5 text-xs text-[#334155]">
                {fit.localized.lineItems.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-2">
                    <span className="flex items-start gap-1.5 min-w-0">
                      <Check size={12} className="text-[#0F172A] mt-0.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A] whitespace-nowrap shrink-0">
                      {item.included ? "Included" : formatAmount(item.amount, currency)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-[#475569] pt-1 border-t border-[#E2E8F0] font-mono tabular-nums">
                40% kickoff: {formatAmount(fit.localized.milestones[0].amount, currency)} ·{" "}
                {fit.estimate.timeline}
              </p>
            </div>

            {fit.deferredItems.length > 0 ? (
              <div className="p-4 rounded-lg bg-white border border-[#E2E8F0] space-y-2">
                <p className="text-[11px] font-semibold text-[#475569]">
                  Phase 2 · Add later (keeps you under cap)
                </p>
                <ul className="space-y-1.5 text-xs text-[#475569]">
                  {fit.deferredItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#94A3B8]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-white border border-[#E2E8F0] space-y-1.5 flex flex-col justify-center">
                <p className="text-[11px] font-semibold text-[#0F172A]">
                  {fit.status === "below-starter" ? "Difference to Starter" : "Remaining buffer"}
                </p>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A]">
                  {formatAmount(
                    fit.status === "below-starter" ? fit.shortfall : fit.remaining,
                    currency
                  )}
                </p>
                <p className="text-[11px] text-[#64748B]">
                  {fit.status === "below-starter"
                    ? "Reach out anyway — we can guide you honestly on the leanest launch."
                    : "Handy for your domain, hosting, or optional polish later."}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onApply(fit.input, true)}
              className="px-5 py-3 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              <span>View Full Proposal</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => onApply(fit.input, false)}
              className="px-4 py-3 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              Fine-tune in Wizard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
