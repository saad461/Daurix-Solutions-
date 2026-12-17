export type CurrencyCode = "USD" | "PKR";

// Single editable exchange rate used for approximate PKR display.
// Set slightly above open-market mid-rate (~276-277 PKR) and rounded cleanly to Rs. 500.
export const USD_TO_PKR_RATE = 280;
export const PKR_ROUND_UNIT = 500;
export const CURRENCY_STORAGE_KEY = "daurix_currency_v1";

export function isValidCurrency(value: string | null | undefined): value is CurrencyCode {
  return value === "USD" || value === "PKR";
}

export function convertUsdToPkr(usd: number, roundUnit = PKR_ROUND_UNIT): number {
  if (usd <= 0) return 0;
  if (usd < 5) {
    return Math.max(100, Math.round((usd * USD_TO_PKR_RATE) / 100) * 100);
  }
  return Math.max(roundUnit, Math.round((usd * USD_TO_PKR_RATE) / roundUnit) * roundUnit);
}

export function convertPkrToUsd(pkr: number): number {
  if (pkr <= 0) return 0;
  return Math.round(pkr / USD_TO_PKR_RATE);
}

export function formatAmount(amount: number, currency: CurrencyCode): string {
  const formatted = Math.round(amount).toLocaleString("en-US");
  return currency === "PKR" ? `Rs. ${formatted}` : `$${formatted}`;
}

export function formatPrice(
  usd: number,
  currency: CurrencyCode,
  options?: { prefix?: string; roundUnit?: number }
): string {
  const prefix = options?.prefix ?? "";
  const value =
    currency === "PKR" ? convertUsdToPkr(usd, options?.roundUnit) : usd;
  return `${prefix}${formatAmount(value, currency)}`;
}

export function formatRangeAmounts(
  minAmount: number,
  maxAmount: number,
  currency: CurrencyCode,
  compact = false
): string {
  const safeMin = Math.round(minAmount);
  const safeMax = Math.max(safeMin, Math.round(maxAmount));
  if (currency === "PKR") {
    return compact
      ? `Rs. ${safeMin.toLocaleString("en-US")}–${safeMax.toLocaleString("en-US")}`
      : `Rs. ${safeMin.toLocaleString("en-US")} – Rs. ${safeMax.toLocaleString("en-US")}`;
  }
  return compact
    ? `$${safeMin.toLocaleString("en-US")}–$${safeMax.toLocaleString("en-US")}`
    : `$${safeMin.toLocaleString("en-US")} – $${safeMax.toLocaleString("en-US")}`;
}

export function formatPriceRange(
  minUsd: number,
  maxUsd: number,
  currency: CurrencyCode,
  compact = false
): string {
  if (currency === "PKR") {
    const minPkr = convertUsdToPkr(minUsd);
    const maxPkr =
      maxUsd > minUsd
        ? Math.max(minPkr + PKR_ROUND_UNIT, convertUsdToPkr(maxUsd))
        : minPkr;
    return formatRangeAmounts(minPkr, maxPkr, "PKR", compact);
  }
  return formatRangeAmounts(minUsd, maxUsd, "USD", compact);
}

export interface DisplayMilestone {
  label: string;
  percent: number;
  amount: number;
  when: string;
}

export function buildDisplayMilestones(
  totalAmount: number,
  currency: CurrencyCode
): DisplayMilestone[] {
  const step = currency === "PKR" ? 100 : 1;
  const kickoff = Math.round((totalAmount * 0.4) / step) * step;
  const preview = Math.round((totalAmount * 0.3) / step) * step;
  const launch = Math.max(0, totalAmount - kickoff - preview);
  return [
    { label: "Kickoff", percent: 40, amount: kickoff, when: "To begin build" },
    { label: "Preview", percent: 30, amount: preview, when: "After design approval" },
    { label: "Launch", percent: 30, amount: launch, when: "Once live" },
  ];
}

// Converts standalone USD dollar tokens (e.g. $60, +$80, ~$10–$15, $0) inside
// advisor knowledge strings into rounded PKR while skipping shorthand like $50k.
export function localizeUsdText(text: string, currency: CurrencyCode): string {
  if (currency !== "PKR" || !text.includes("$")) return text;

  const withRanges = text.replace(
    /\$([0-9]{1,4})\s*[–-]\s*\$([0-9]{1,4})(?![kKmM0-9])/g,
    (_match, lowStr: string, highStr: string) => {
      const low = parseInt(lowStr, 10);
      const high = parseInt(highStr, 10);
      return formatPriceRange(low, high, "PKR", true);
    }
  );

  return withRanges.replace(
    /\$([0-9]{1,5}(?:,[0-9]{3})*)(?![kKmM0-9])/g,
    (_match, numStr: string) => {
      const usd = parseInt(numStr.replace(/,/g, ""), 10);
      if (Number.isNaN(usd)) return _match;
      return formatPrice(usd, "PKR");
    }
  );
}
