"use client";

import { ArrowUpRight, Trash2, X } from "lucide-react";
import {
  calculateEstimate,
  getFeaturePrice,
  getLocalizedEstimate,
  type EstimateInput,
} from "@/lib/pricing";
import { formatAmount, formatRangeAmounts, type CurrencyCode } from "@/lib/currency";

export interface SavedEstimate {
  id: string;
  label: string;
  input: EstimateInput;
}

export function getConfigSignature(input: EstimateInput): string {
  const sorted = [...new Set(input.features)].sort().join(",");
  return `${input.typeId}|${sorted}|${input.sizeId}|${input.contentId}|${input.speedId}`;
}

export function SavedEstimatesCompare({
  items,
  currency,
  activeSignature,
  onLoad,
  onRemove,
  onClear,
}: {
  items: SavedEstimate[];
  currency: CurrencyCode;
  activeSignature: string | null;
  onLoad: (item: SavedEstimate) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  if (items.length === 0) return null;

  const computed = items.map((item) => {
    const estimate = calculateEstimate(item.input);
    const localized = getLocalizedEstimate(estimate, currency);
    const sig = getConfigSignature(item.input);
    const paidFeatures = estimate.selectedFeatures.filter(
      (f) => !getFeaturePrice(f, estimate.type.id).included
    );
    return { item, estimate, localized, sig, paidFeatures };
  });

  const lowestTotal =
    computed.length >= 2
      ? Math.min(...computed.map((c) => c.localized.startingTotal))
      : null;

  return (
    <section
      id="saved-estimates"
      aria-label="Saved estimate comparison"
      className="mt-10 bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)] print:hidden"
    >
      <div className="px-5 sm:px-8 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            Saved Estimates ({items.length} of 3)
          </h3>
          <p className="text-xs text-[#475569]">
            Compare up to three configurations side by side in {currency}.
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer py-1.5"
        >
          <Trash2 size={13} />
          <span>Clear all</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-white">
              <th className="w-40 px-5 sm:px-6 py-4 text-xs font-semibold text-[#475569] align-top">
                Specification
              </th>
              {computed.map(({ item, estimate, localized, sig }) => {
                const isActive = activeSignature === sig;
                const isLowest =
                  lowestTotal !== null && localized.startingTotal === lowestTotal;
                return (
                  <th
                    key={item.id}
                    className={`px-5 py-4 border-l border-[#E2E8F0] align-top ${
                      isActive ? "bg-[#F8FAFC]" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-display text-sm font-bold text-[#0F172A] block truncate">
                          {item.label || estimate.type.shortLabel}
                        </span>
                        <span className="text-[11px] font-normal text-[#475569] block mt-0.5">
                          {estimate.type.shortLabel}
                          {isActive ? " · Current" : ""}
                          {isLowest ? " · Lowest" : ""}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.label || estimate.type.shortLabel}`}
                        className="p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer shrink-0"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Budget range
              </td>
              {computed.map(({ item, localized, sig }) => (
                <td
                  key={`${item.id}-range`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] font-mono tabular-nums font-bold text-[#0F172A] whitespace-nowrap ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {formatRangeAmounts(localized.min, localized.max, currency, true)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                40% kickoff
              </td>
              {computed.map(({ item, localized, sig }) => (
                <td
                  key={`${item.id}-kickoff`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] font-mono tabular-nums text-[#0F172A] whitespace-nowrap ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {formatAmount(localized.milestones[0].amount, currency)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Timeline
              </td>
              {computed.map(({ item, estimate, sig }) => (
                <td
                  key={`${item.id}-time`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] font-mono tabular-nums text-[#0F172A] whitespace-nowrap ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {estimate.timeline}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Scope size
              </td>
              {computed.map(({ item, estimate, sig }) => (
                <td
                  key={`${item.id}-size`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] text-[#334155] ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {estimate.size.label} ({estimate.size.rangeLabel})
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Paid add-ons
              </td>
              {computed.map(({ item, paidFeatures, sig }) => (
                <td
                  key={`${item.id}-feats`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] text-[#334155] ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {paidFeatures.length > 0
                    ? paidFeatures.map((f) => f.shortLabel).join(", ")
                    : "Essentials only"}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Content &amp; pace
              </td>
              {computed.map(({ item, estimate, sig }) => (
                <td
                  key={`${item.id}-pace`}
                  className={`px-5 py-3.5 border-l border-[#E2E8F0] text-[#334155] ${
                    activeSignature === sig ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  {estimate.content.label} · {estimate.speed.label}
                </td>
              ))}
            </tr>
            <tr className="bg-[#F8FAFC]/60">
              <td className="px-5 sm:px-6 py-3.5 font-medium text-[#475569]">
                Action
              </td>
              {computed.map(({ item, sig }) => {
                const isActive = activeSignature === sig;
                return (
                  <td
                    key={`${item.id}-act`}
                    className={`px-5 py-3.5 border-l border-[#E2E8F0] ${
                      isActive ? "bg-[#F8FAFC]" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onLoad(item)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>{isActive ? "Viewing now" : "Load proposal"}</span>
                      {!isActive && <ArrowUpRight size={13} />}
                    </button>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
