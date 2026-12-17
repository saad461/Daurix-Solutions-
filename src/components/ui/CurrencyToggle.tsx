"use client";

import React from "react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import type { CurrencyCode } from "@/lib/currency";
import { cn } from "@/lib/utils";

const OPTIONS: CurrencyCode[] = ["USD", "PKR"];

export function CurrencyToggle({
  size = "sm",
  variant = "light",
  className,
}: {
  size?: "sm" | "md";
  variant?: "light" | "dark";
  className?: string;
}) {
  const { currency, setCurrency } = useCurrency();
  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label="Display currency"
      className={cn(
        "inline-flex items-center p-0.5 rounded-lg border shrink-0",
        isDark
          ? "bg-[#0F172A] border-[#334155]"
          : "bg-[#F1F5F9] border-[#CBD5E1]",
        className
      )}
    >
      {OPTIONS.map((code) => {
        const active = currency === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setCurrency(code)}
            className={cn(
              "font-mono font-semibold tabular-nums rounded-md transition-colors whitespace-nowrap cursor-pointer",
              size === "md"
                ? "px-3 py-1.5 text-xs min-h-[34px]"
                : "px-2 py-1 text-[11px] min-h-[30px]",
              active
                ? isDark
                  ? "bg-white text-[#0F172A]"
                  : "bg-[#0F172A] text-white"
                : isDark
                  ? "text-[#CBD5E1] hover:text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
