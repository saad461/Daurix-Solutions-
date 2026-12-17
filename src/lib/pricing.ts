import {
  PKR_ROUND_UNIT,
  USD_TO_PKR_RATE,
  buildDisplayMilestones,
  convertUsdToPkr,
  formatAmount,
  formatPriceRange,
  formatRangeAmounts,
  type CurrencyCode,
} from "./currency";

export type ProjectTypeId = "website" | "ecommerce" | "mvp" | "custom";
export type FeatureId =
  | "auth"
  | "payments"
  | "cms"
  | "ai"
  | "seo"
  | "multilingual";
export type SizeId = "small" | "medium" | "large";
export type ContentId = "ready" | "polish" | "scratch";
export type SpeedId = "standard" | "rush";
export type StartWindowId = "flexible" | "this-week" | "next-week" | "two-weeks";
export type BuildMode = "new" | "redesign";

export interface ProjectTypeOption {
  id: ProjectTypeId;
  label: string;
  shortLabel: string;
  description: string;
  basePrice: number;
  baseWeeks: [number, number];
  defaultProjectSlug: string;
  contactLabel: string;
}

export interface FeatureOption {
  id: FeatureId;
  label: string;
  shortLabel: string;
  description: string;
  price: number;
  priceByType?: Partial<Record<ProjectTypeId, number>>;
  includedIn?: ProjectTypeId[];
  includedNote?: string;
  extraWeeks: number;
  deliverable: string;
  details: string[];
}

export interface SizeOption {
  id: SizeId;
  label: string;
  rangeLabel: string;
  description: string;
  priceByType: Record<ProjectTypeId, number>;
  extraWeeks: number;
}

export interface ContentOption {
  id: ContentId;
  label: string;
  description: string;
  price: number;
  extraWeeks: number;
}

export interface SpeedOption {
  id: SpeedId;
  label: string;
  description: string;
  rushMultiplier: number;
  minRushFee: number;
}

export const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "website",
    label: "Business Website",
    shortLabel: "Starter Website",
    description:
      "Clean, fast site to showcase your brand, build trust, and capture leads.",
    basePrice: 60,
    baseWeeks: [1, 2],
    defaultProjectSlug: "aaleimran-welfare",
    contactLabel: "Business Website",
  },
  {
    id: "ecommerce",
    label: "Online Store",
    shortLabel: "Online Store",
    description:
      "Custom storefront with product catalog, filters, cart, and secure checkout.",
    basePrice: 250,
    baseWeeks: [2, 4],
    defaultProjectSlug: "musarat-boutique",
    contactLabel: "Online Store",
  },
  {
    id: "mvp",
    label: "Startup MVP / Web App",
    shortLabel: "Startup MVP",
    description:
      "Version 1 software product with user accounts, database, and dashboards.",
    basePrice: 550,
    baseWeeks: [3, 6],
    defaultProjectSlug: "byon-site",
    contactLabel: "Startup MVP / Web App",
  },
  {
    id: "custom",
    label: "Custom Portal or Tool",
    shortLabel: "Custom Portal",
    description:
      "Booking flow, client portal, interactive calculator, or internal workflow app.",
    basePrice: 400,
    baseWeeks: [3, 5],
    defaultProjectSlug: "fitneura",
    contactLabel: "Custom Portal / Tool",
  },
];

export const FEATURE_OPTIONS: FeatureOption[] = [
  {
    id: "auth",
    label: "User Login & Accounts",
    shortLabel: "User Login",
    description:
      "Sign-up, password reset, and private member or client-only pages.",
    price: 60,
    includedIn: ["mvp"],
    includedNote: "Included in Startup MVP",
    extraWeeks: 0.5,
    deliverable: "Secure user sign-up, login, and protected account pages",
    details: [
      "Email/password or magic-link sign-up & login screens",
      "Forgot-password reset flow and protected private routes",
      "Basic user profile view (or role-based admin/member gate)",
    ],
  },
  {
    id: "payments",
    label: "Online Payments",
    shortLabel: "Payments",
    description:
      "Accept cards, wallets, or COD — Safepay, PayFast, JazzCash/EasyPaisa, or Stripe/Shopify.",
    price: 80,
    includedIn: ["ecommerce"],
    includedNote: "Included in Online Store",
    extraWeeks: 0.5,
    deliverable:
      "Checkout & payment integration (COD, Safepay/PayFast, JazzCash/EasyPaisa, or Stripe/Shopify)",
    details: [
      "COD form with city, phone & address capture + WhatsApp summary",
      "Integration with your merchant account (Safepay, PayFast, or Stripe)",
      "Order confirmation screen and automated email receipt",
    ],
  },
  {
    id: "cms",
    label: "Blog & Easy Editing",
    shortLabel: "Blog / CMS",
    description:
      "Update text, photos, and blog articles anytime without touching code.",
    price: 50,
    extraWeeks: 0.5,
    deliverable: "Easy-to-edit CMS for updating pages, images, or posts",
    details: [
      "Simple browser editor for adding or editing posts, images & text",
      "Clean blog listing and article detail pages styled to your brand",
      "Short walkthrough showing how to publish updates yourself",
    ],
  },
  {
    id: "ai",
    label: "AI Assistant or Search",
    shortLabel: "AI Features",
    description:
      "Smart customer Q&A helper, document search, or automated workflows.",
    price: 110,
    extraWeeks: 1,
    deliverable: "Custom AI assistant or smart workflow wired securely on the server",
    details: [
      "Server-side integration so your API key stays completely private",
      "Trained/grounded on your FAQs, catalog, or uploaded service info",
      "Rate-limited with graceful fallback to WhatsApp or contact form",
    ],
  },
  {
    id: "seo",
    label: "Advanced SEO & Analytics",
    shortLabel: "SEO & Analytics",
    description:
      "Keyword meta tuning, structured data, and privacy-friendly traffic tracking.",
    price: 40,
    extraWeeks: 0.25,
    deliverable: "On-page SEO tuning, sitemap submission setup & analytics",
    details: [
      "Goes beyond built-in SEO (which already includes titles, sitemap & SSL)",
      "Per-page keyword tuning, Schema.org JSON-LD & OpenGraph share cards",
      "Google Search Console verification + Analytics / Meta Pixel setup",
    ],
  },
  {
    id: "multilingual",
    label: "Second Language Support",
    shortLabel: "Multi-Language",
    description:
      "Clean language switcher (for example English alongside Urdu or Arabic).",
    price: 70,
    extraWeeks: 0.5,
    deliverable: "Dual-language switcher and localized layout support",
    details: [
      "Instant header language switcher remembered across visits",
      "Clean RTL layout mirroring when pairing English with Urdu or Arabic",
      "Structured translation dictionary for easy future text edits",
    ],
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: "small",
    label: "Compact",
    rangeLabel: "1–4 pages",
    description:
      "Focused layout covering the essentials to get online quickly.",
    priceByType: { website: 0, ecommerce: 0, mvp: 0, custom: 0 },
    extraWeeks: 0,
  },
  {
    id: "medium",
    label: "Standard",
    rangeLabel: "5–8 pages",
    description:
      "Room for dedicated service pages, case studies, FAQ, and supporting views.",
    priceByType: { website: 50, ecommerce: 80, mvp: 90, custom: 70 },
    extraWeeks: 0.5,
  },
  {
    id: "large",
    label: "Expanded",
    rangeLabel: "9–15+ pages",
    description:
      "Multi-section site or multi-view app with extra landing or dashboard screens.",
    priceByType: { website: 120, ecommerce: 170, mvp: 220, custom: 160 },
    extraWeeks: 1.5,
  },
];

export const CONTENT_OPTIONS: ContentOption[] = [
  {
    id: "ready",
    label: "Content Ready",
    description: "I already have my logo, wording, and photos ready to share.",
    price: 0,
    extraWeeks: 0,
  },
  {
    id: "polish",
    label: "Need Light Polish",
    description: "I have rough notes — help tighten headlines and structure.",
    price: 35,
    extraWeeks: 0,
  },
  {
    id: "scratch",
    label: "Start From Scratch",
    description: "Help write page copy, organize sections, and pick visual style.",
    price: 80,
    extraWeeks: 0.5,
  },
];

export const SPEED_OPTIONS: SpeedOption[] = [
  {
    id: "standard",
    label: "Standard Pace",
    description: "Steady schedule with weekly live previews and relaxed review time.",
    rushMultiplier: 0,
    minRushFee: 0,
  },
  {
    id: "rush",
    label: "Priority Rush",
    description: "Focused sprint for a tight launch deadline (~25% faster, +25%).",
    rushMultiplier: 0.25,
    minRushFee: 30,
  },
];

export interface EstimateInput {
  typeId: ProjectTypeId;
  features: FeatureId[];
  sizeId: SizeId;
  contentId: ContentId;
  speedId: SpeedId;
}

export type LineItemKind = "type" | "feature" | "size" | "content" | "speed";

export interface EstimateLineItem {
  id: string;
  kind: LineItemKind;
  featureId?: FeatureId;
  label: string;
  detail?: string;
  amount: number;
  included?: boolean;
}

export interface EstimateMilestone {
  label: string;
  percent: number;
  amount: number;
  when: string;
}

export interface EstimatePhase {
  step: string;
  label: string;
  window: string;
  detail: string;
  milestoneNote: string;
  sharePercent: number;
  startDays: number;
  endDays: number;
}

export interface PlannerPreset {
  id: string;
  label: string;
  summary: string;
  input: EstimateInput;
}

export const PLANNER_PRESETS: PlannerPreset[] = [
  {
    id: "starter-business",
    label: "Starter Business",
    summary: "Compact site · 1–4 pages · essentials",
    input: {
      typeId: "website",
      features: [],
      sizeId: "small",
      contentId: "ready",
      speedId: "standard",
    },
  },
  {
    id: "cod-store",
    label: "Pakistani COD Store",
    summary: "Online store · 5–8 pages · COD & SEO ready",
    input: {
      typeId: "ecommerce",
      features: ["seo"],
      sizeId: "medium",
      contentId: "ready",
      speedId: "standard",
    },
  },
  {
    id: "service-booking",
    label: "Service & Booking",
    summary: "Custom portal · client login · standard",
    input: {
      typeId: "custom",
      features: ["auth"],
      sizeId: "small",
      contentId: "polish",
      speedId: "standard",
    },
  },
  {
    id: "startup-mvp",
    label: "Startup MVP",
    summary: "Web app · 5–8 screens · payments & SEO",
    input: {
      typeId: "mvp",
      features: ["payments", "seo"],
      sizeId: "medium",
      contentId: "ready",
      speedId: "standard",
    },
  },
  {
    id: "portfolio-agency",
    label: "Portfolio & Agency",
    summary: "Business site · 1–4 pages · blog & SEO",
    input: {
      typeId: "website",
      features: ["cms", "seo"],
      sizeId: "small",
      contentId: "polish",
      speedId: "standard",
    },
  },
  {
    id: "academy-courses",
    label: "Academy & Courses",
    summary: "Custom portal · 5–8 pages · login & CMS",
    input: {
      typeId: "custom",
      features: ["auth", "cms"],
      sizeId: "medium",
      contentId: "ready",
      speedId: "standard",
    },
  },
];

export const START_WINDOW_OPTIONS: Array<{
  id: StartWindowId;
  label: string;
  offsetDays: number;
}> = [
  { id: "flexible", label: "Flexible", offsetDays: -1 },
  { id: "this-week", label: "This week", offsetDays: 2 },
  { id: "next-week", label: "Next week", offsetDays: 7 },
  { id: "two-weeks", label: "In 2 weeks", offsetDays: 14 },
];

export interface EstimateResult {
  type: ProjectTypeOption;
  size: SizeOption;
  content: ContentOption;
  speed: SpeedOption;
  selectedFeatures: FeatureOption[];
  lineItems: EstimateLineItem[];
  subtotal: number;
  rushFee: number;
  min: number;
  max: number;
  minDays: number;
  maxDays: number;
  minWeeks: number;
  maxWeeks: number;
  timeline: string;
  phases: EstimatePhase[];
  milestones: EstimateMilestone[];
  deliverables: string[];
  recommendedProjectSlug: string;
  summaryText: string;
  shareParams: URLSearchParams;
}

export function getFeaturePrice(
  feature: FeatureOption,
  typeId: ProjectTypeId
): { amount: number; included: boolean } {
  if (feature.includedIn?.includes(typeId)) {
    return { amount: 0, included: true };
  }
  const override = feature.priceByType?.[typeId];
  return { amount: override ?? feature.price, included: false };
}

export function isValidProjectType(val: string): val is ProjectTypeId {
  return PROJECT_TYPES.some((t) => t.id === val);
}

export function isValidFeature(val: string): val is FeatureId {
  return FEATURE_OPTIONS.some((f) => f.id === val);
}

export function isValidSize(val: string): val is SizeId {
  return SIZE_OPTIONS.some((s) => s.id === val);
}

export function isValidContent(val: string): val is ContentId {
  return CONTENT_OPTIONS.some((c) => c.id === val);
}

export function isValidSpeed(val: string): val is SpeedId {
  return SPEED_OPTIONS.some((s) => s.id === val);
}

export function buildMilestones(total: number): EstimateMilestone[] {
  const kickoff = Math.round(total * 0.4);
  const preview = Math.round(total * 0.3);
  const launch = Math.max(0, total - kickoff - preview);
  return [
    { label: "Kickoff", percent: 40, amount: kickoff, when: "To begin build" },
    { label: "Preview", percent: 30, amount: preview, when: "After design approval" },
    { label: "Launch", percent: 30, amount: launch, when: "Once live" },
  ];
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const type =
    PROJECT_TYPES.find((t) => t.id === input.typeId) || PROJECT_TYPES[0];
  const size = SIZE_OPTIONS.find((s) => s.id === input.sizeId) || SIZE_OPTIONS[0];
  const content =
    CONTENT_OPTIONS.find((c) => c.id === input.contentId) || CONTENT_OPTIONS[0];
  const speed =
    SPEED_OPTIONS.find((s) => s.id === input.speedId) || SPEED_OPTIONS[0];

  const uniqueFeatureIds = Array.from(new Set(input.features));
  const selectedFeatures = FEATURE_OPTIONS.filter((f) =>
    uniqueFeatureIds.includes(f.id)
  );

  const lineItems: EstimateLineItem[] = [
    {
      id: `type-${type.id}`,
      kind: "type",
      label: `${type.label} (Base)`,
      detail: `${type.baseWeeks[0]}–${type.baseWeeks[1]} weeks baseline`,
      amount: type.basePrice,
    },
  ];

  let subtotal = type.basePrice;
  let extraWeeks = 0;

  for (const feature of selectedFeatures) {
    const { amount, included } = getFeaturePrice(feature, type.id);
    lineItems.push({
      id: `feature-${feature.id}`,
      kind: "feature",
      featureId: feature.id,
      label: feature.label,
      detail: included ? feature.includedNote : undefined,
      amount,
      included,
    });
    subtotal += amount;
    if (!included) {
      extraWeeks += feature.extraWeeks;
    }
  }

  const sizePrice = size.priceByType[type.id];
  if (sizePrice > 0) {
    lineItems.push({
      id: `size-${size.id}`,
      kind: "size",
      label: `${size.label} Scope (${size.rangeLabel})`,
      amount: sizePrice,
    });
    subtotal += sizePrice;
  }
  extraWeeks += size.extraWeeks;

  if (content.price > 0) {
    lineItems.push({
      id: `content-${content.id}`,
      kind: "content",
      label: `Copy & Design: ${content.label}`,
      amount: content.price,
    });
    subtotal += content.price;
  }
  extraWeeks += content.extraWeeks;

  let rushFee = 0;
  if (speed.id === "rush") {
    const rawRush = Math.max(speed.minRushFee, subtotal * speed.rushMultiplier);
    rushFee = Math.round(rawRush / 5) * 5;
    lineItems.push({
      id: "speed-rush",
      kind: "speed",
      label: "Priority Rush Sprint",
      detail: "~25% faster turnaround",
      amount: rushFee,
    });
  }

  const min = subtotal + rushFee;
  const unit = min < 300 ? 10 : 25;
  const rawMax = Math.ceil((min * 1.2) / unit) * unit;
  const max = Math.max(min + (min < 150 ? 20 : unit * 2), rawMax);

  let minWeeksRaw = type.baseWeeks[0] + extraWeeks * 0.7;
  let maxWeeksRaw = type.baseWeeks[1] + extraWeeks;
  if (speed.id === "rush") {
    minWeeksRaw = Math.max(0.75, minWeeksRaw * 0.75);
    maxWeeksRaw = Math.max(1, maxWeeksRaw * 0.75);
  }
  const roundedMinW = Math.max(1, Math.round(minWeeksRaw));
  const roundedMaxW = Math.max(roundedMinW, Math.round(maxWeeksRaw));
  const isFiveToSeven = speed.id === "rush" && roundedMinW === 1 && roundedMaxW === 1;
  const timeline = isFiveToSeven
    ? "5–7 days"
    : roundedMinW === roundedMaxW
      ? `${roundedMinW} week${roundedMinW === 1 ? "" : "s"}`
      : `${roundedMinW}–${roundedMaxW} weeks`;

  const minDays = isFiveToSeven ? 5 : roundedMinW * 7;
  const maxDays = isFiveToSeven ? 7 : roundedMaxW * 7;

  const p1End = Math.max(2, Math.round(maxDays * 0.25));
  const p2End = Math.max(p1End + 2, Math.round(maxDays * 0.75));
  const formatDaySpan = (start: number, end: number) => {
    if (maxDays <= 10) return `Days ${start}–${end}`;
    const wStart = Math.max(1, Math.ceil(start / 7));
    const wEnd = Math.max(wStart, Math.ceil(end / 7));
    return wStart === wEnd ? `Week ${wStart}` : `Weeks ${wStart}–${wEnd}`;
  };

  const phases: EstimatePhase[] = [
    {
      step: "01",
      label: "Discovery & Layout",
      window: formatDaySpan(1, p1End),
      detail:
        content.id === "scratch"
          ? "Scope lock, page copywriting outline, and initial wireframe direction."
          : "Scope lock, brand & content intake, and core page structure.",
      milestoneNote: "40% kickoff begins sprint",
      sharePercent: 25,
      startDays: 0,
      endDays: p1End,
    },
    {
      step: "02",
      label: "Build & Live Preview",
      window: formatDaySpan(p1End + 1, p2End),
      detail:
        type.id === "ecommerce"
          ? "Storefront build, catalog & checkout wiring, and interactive preview link."
          : type.id === "mvp"
            ? "Database, user accounts, core dashboard, and interactive staging preview."
            : "Responsive frontend build, forms/integrations, and interactive preview link.",
      milestoneNote: "30% after preview approval",
      sharePercent: 50,
      startDays: p1End,
      endDays: p2End,
    },
    {
      step: "03",
      label: "QA & Live Launch",
      window: formatDaySpan(p2End + 1, maxDays),
      detail:
        "2 revision rounds, phone & speed checks, domain/SSL launch, and source handover.",
      milestoneNote: "30% on live launch",
      sharePercent: 25,
      startDays: p2End,
      endDays: maxDays,
    },
  ];

  const milestones = buildMilestones(min);

  const deliverables: string[] = [
    "Clean, mobile-first design tested on phone & desktop",
    type.id === "ecommerce"
      ? "Product catalog, cart & checkout (COD, WhatsApp, Safepay/PayFast, or Stripe/Shopify)"
      : type.id === "mvp"
        ? "User accounts, database setup & core app dashboard"
        : type.id === "custom"
          ? "Custom interactive workflow tailored to your business"
          : `${size.rangeLabel} layout with contact form wired to your inbox`,
    "Fast loading speed & basic Google SEO setup",
    ...selectedFeatures
      .filter((f) => !f.includedIn?.includes(type.id))
      .map((f) => f.deliverable),
    type.id === "mvp"
      ? "21 days of free post-launch bug-fix support"
      : "14 days of free post-launch bug-fix support",
    "100% ownership of your domain, hosting & source code",
  ];

  let recommendedProjectSlug = type.defaultProjectSlug;
  if (selectedFeatures.some((f) => f.id === "ai") && type.id !== "ecommerce") {
    recommendedProjectSlug = "daurix-skills";
  }

  const featureSummary =
    selectedFeatures.length > 0
      ? selectedFeatures
          .map((f) => {
            const { included } = getFeaturePrice(f, type.id);
            return included ? `${f.shortLabel} (incl.)` : f.shortLabel;
          })
          .join(", ")
      : "Core essentials only";

  const summaryText = [
    `${type.label} · ${size.label} (${size.rangeLabel})`,
    `Features: ${featureSummary}`,
    `Content: ${content.label} · Speed: ${speed.label}`,
    `Estimated Budget: $${min.toLocaleString()}–$${max.toLocaleString()}`,
    `Milestones (40/30/30 on $${min.toLocaleString()}): $${milestones[0].amount} kickoff / $${milestones[1].amount} preview / $${milestones[2].amount} launch`,
    `Estimated Timeline: ${timeline}`,
  ].join("\n");

  const shareParams = new URLSearchParams();
  shareParams.set("type", type.id);
  if (selectedFeatures.length > 0) {
    shareParams.set("features", selectedFeatures.map((f) => f.id).join(","));
  }
  shareParams.set("size", size.id);
  shareParams.set("content", content.id);
  shareParams.set("speed", speed.id);
  shareParams.set("view", "result");

  return {
    type,
    size,
    content,
    speed,
    selectedFeatures,
    lineItems,
    subtotal,
    rushFee,
    min,
    max,
    minDays,
    maxDays,
    minWeeks: roundedMinW,
    maxWeeks: roundedMaxW,
    timeline,
    phases,
    milestones,
    deliverables,
    recommendedProjectSlug,
    summaryText,
    shareParams,
  };
}

export function getPaidFeatureCount(estimate: EstimateResult): number {
  return estimate.selectedFeatures.filter(
    (f) => !f.includedIn?.includes(estimate.type.id)
  ).length;
}

export interface LeanerOption {
  label: string;
  reason: string;
  input: EstimateInput;
}

export function buildLeanerOption(input: EstimateInput): LeanerOption | null {
  const paidFeatures = FEATURE_OPTIONS.filter(
    (f) => input.features.includes(f.id) && !f.includedIn?.includes(input.typeId)
  );

  if (input.speedId === "rush") {
    return {
      label: "Switch to Standard Pace",
      reason: "Removes the priority rush fee while keeping every page and feature.",
      input: { ...input, speedId: "standard" },
    };
  }
  if (input.sizeId === "large") {
    return {
      label: "Launch Standard Size (5–8 pages) First",
      reason: "Ship core pages sooner and add the remaining screens in phase two.",
      input: { ...input, sizeId: "medium" },
    };
  }
  if (paidFeatures.length >= 2) {
    return {
      label: "Keep Core + 1 Priority Add-On",
      reason: `Start with ${paidFeatures[0].shortLabel} now and layer the other add-ons later.`,
      input: {
        ...input,
        features: [
          ...input.features.filter((id) =>
            FEATURE_OPTIONS.find((f) => f.id === id)?.includedIn?.includes(input.typeId)
          ),
          paidFeatures[0].id,
        ],
      },
    };
  }
  if (input.contentId === "scratch") {
    return {
      label: "Share Rough Notes (Light Polish)",
      reason: "Write rough bullet points yourself and we'll tighten the wording.",
      input: { ...input, contentId: "polish" },
    };
  }
  if (input.typeId !== "website") {
    return {
      label: "Phase 1: Starter Business Website",
      reason: "Go live fast to collect leads or WhatsApp orders, then upgrade on the same code.",
      input: {
        typeId: "website",
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      },
    };
  }
  if (paidFeatures.length === 1 || input.sizeId === "medium" || input.contentId === "polish") {
    return {
      label: "Trim to Starter Essentials",
      reason: "Start with the compact 1–4 page package and add extras once revenue rolls in.",
      input: {
        typeId: "website",
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      },
    };
  }
  return null;
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function getLaunchDateWindow(
  estimate: EstimateResult,
  startWindow: StartWindowId,
  anchorDate: Date | null
): { startLabel: string; rangeLabel: string; startDate: Date } | null {
  if (!anchorDate || startWindow === "flexible") return null;
  const opt = START_WINDOW_OPTIONS.find((o) => o.id === startWindow);
  if (!opt || opt.offsetDays < 0) return null;

  const startDate = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() + opt.offsetDays);
  const earlyEnd = new Date(startDate.getTime() + estimate.minDays * 86400000);
  const lateEnd = new Date(startDate.getTime() + estimate.maxDays * 86400000);
  const rangeLabel =
    formatShortDate(earlyEnd) === formatShortDate(lateEnd)
      ? formatShortDate(lateEnd)
      : `${formatShortDate(earlyEnd)} – ${formatShortDate(lateEnd)}`;

  return {
    startLabel: formatShortDate(startDate),
    rangeLabel,
    startDate,
  };
}

export function getExcludedScopeItems(
  typeId: ProjectTypeId,
  currency: CurrencyCode
): string[] {
  const items = [
    `Domain name registration (~${formatPriceRange(10, 15, currency, true)}/yr for .com; .pk via PKNIC)`,
    `Hosting plan (${currency === "PKR" ? "Rs. 0" : "$0"} starter tier up to ~${formatPriceRange(10, 20, currency, true)}/mo for high traffic)`,
    "Paid stock photos, premium fonts, or third-party API usage (if requested)",
  ];
  if (typeId === "ecommerce") {
    items.splice(
      2,
      0,
      "Payment gateway merchant approval & per-transaction fees (Safepay, PayFast, or Stripe)"
    );
  }
  return items;
}

export interface LocalizedEstimateMeta {
  projectName?: string;
  projectNote?: string;
  launchDateLabel?: string;
  buildMode?: BuildMode;
  existingUrl?: string;
  readinessSummary?: string;
}

export function sanitizeWebsiteUrl(raw: string): string {
  const cleaned = raw.replace(/[\u0000-\u001F\u007F\s]+/g, "").trim().slice(0, 120);
  if (!cleaned) return "";
  if (/^(javascript|data|vbscript|file):/i.test(cleaned)) return "";
  return cleaned;
}

export interface LocalizedEstimate {
  currency: CurrencyCode;
  lineItems: EstimateLineItem[];
  startingTotal: number;
  min: number;
  max: number;
  milestones: EstimateMilestone[];
  summaryText: string;
  shareParams: URLSearchParams;
}

export function getLocalizedEstimate(
  estimate: EstimateResult,
  currency: CurrencyCode,
  meta?: LocalizedEstimateMeta
): LocalizedEstimate {
  const cleanName = (meta?.projectName || "").trim().slice(0, 60);
  const cleanNote = (meta?.projectNote || "").trim().slice(0, 180);
  const cleanLaunch = (meta?.launchDateLabel || "").trim();
  const buildMode: BuildMode = meta?.buildMode === "redesign" ? "redesign" : "new";
  const cleanUrl = buildMode === "redesign" ? sanitizeWebsiteUrl(meta?.existingUrl || "") : "";
  const cleanReadiness = (meta?.readinessSummary || "").trim();

  const featureSummary =
    estimate.selectedFeatures.length > 0
      ? estimate.selectedFeatures
          .map((f) => {
            const { included } = getFeaturePrice(f, estimate.type.id);
            return included ? `${f.shortLabel} (incl.)` : f.shortLabel;
          })
          .join(", ")
      : "Core essentials only";

  const shareParams = new URLSearchParams(estimate.shareParams);
  if (cleanName) shareParams.set("name", cleanName);
  if (buildMode === "redesign") shareParams.set("mode", "redesign");

  const modeLine =
    buildMode === "redesign"
      ? `Build Type: Redesign / Migration${cleanUrl ? ` (${cleanUrl})` : ""}`
      : null;

  if (currency === "USD") {
    const lines = [
      ...(cleanName ? [`Project: ${cleanName}`] : []),
      ...(modeLine ? [modeLine] : []),
      `${estimate.type.label} · ${estimate.size.label} (${estimate.size.rangeLabel})`,
      `Features: ${featureSummary}`,
      `Content: ${estimate.content.label} · Speed: ${estimate.speed.label}`,
      `Estimated Budget: ${formatRangeAmounts(estimate.min, estimate.max, "USD", true)}`,
      `Milestones (40/30/30 on ${formatAmount(estimate.min, "USD")}): ${formatAmount(estimate.milestones[0].amount, "USD")} kickoff / ${formatAmount(estimate.milestones[1].amount, "USD")} preview / ${formatAmount(estimate.milestones[2].amount, "USD")} launch`,
      `Estimated Timeline: ${estimate.timeline}${cleanLaunch ? ` (${cleanLaunch})` : ""}`,
      ...(cleanReadiness ? [cleanReadiness] : []),
      ...(cleanNote ? [`Note: ${cleanNote}`] : []),
    ];
    return {
      currency: "USD",
      lineItems: estimate.lineItems,
      startingTotal: estimate.min,
      min: estimate.min,
      max: estimate.max,
      milestones: estimate.milestones,
      summaryText: lines.join("\n"),
      shareParams,
    };
  }

  // Round each non-included line item to Rs. 500 and sum them so the
  // displayed breakdown and 40/30/30 milestones always add up exactly.
  const lineItems = estimate.lineItems.map((item) => ({
    ...item,
    amount: item.included ? 0 : convertUsdToPkr(item.amount),
  }));
  const startingTotal = lineItems.reduce(
    (sum, item) => sum + (item.included ? 0 : item.amount),
    0
  );
  const convertedMax = convertUsdToPkr(estimate.max);
  const ratio = estimate.max / Math.max(1, estimate.min);
  const ratioMax =
    Math.ceil((startingTotal * ratio) / PKR_ROUND_UNIT) * PKR_ROUND_UNIT;
  const min = startingTotal;
  const max = Math.max(startingTotal + 2000, convertedMax, ratioMax);
  const milestones = buildDisplayMilestones(startingTotal, "PKR");

  const summaryText = [
    ...(cleanName ? [`Project: ${cleanName}`] : []),
    ...(modeLine ? [modeLine] : []),
    `${estimate.type.label} · ${estimate.size.label} (${estimate.size.rangeLabel})`,
    `Features: ${featureSummary}`,
    `Content: ${estimate.content.label} · Speed: ${estimate.speed.label}`,
    `Estimated Budget: ${formatRangeAmounts(min, max, "PKR", true)} (approx. 1 USD = Rs. ${USD_TO_PKR_RATE})`,
    `Milestones (40/30/30 on ${formatAmount(min, "PKR")}): ${formatAmount(milestones[0].amount, "PKR")} kickoff / ${formatAmount(milestones[1].amount, "PKR")} preview / ${formatAmount(milestones[2].amount, "PKR")} launch`,
    `Estimated Timeline: ${estimate.timeline}${cleanLaunch ? ` (${cleanLaunch})` : ""}`,
    ...(cleanReadiness ? [cleanReadiness] : []),
    ...(cleanNote ? [`Note: ${cleanNote}`] : []),
  ].join("\n");

  shareParams.set("currency", "PKR");

  return {
    currency: "PKR",
    lineItems,
    startingTotal,
    min,
    max,
    milestones,
    summaryText,
    shareParams,
  };
}

export interface BudgetFitResult {
  status: "below-starter" | "phased" | "fit";
  input: EstimateInput;
  estimate: EstimateResult;
  localized: LocalizedEstimate;
  remaining: number;
  shortfall: number;
  deferredItems: string[];
  headline: string;
  note: string;
}

export function buildScopeForBudget(
  budgetAmount: number,
  currency: CurrencyCode,
  preferredGoal: ProjectTypeId | "auto" = "auto",
  preferredFeatures: FeatureId[] = []
): BudgetFitResult {
  const cap = Math.max(0, Math.floor(budgetAmount));
  const starterInput: EstimateInput = {
    typeId: "website",
    features: [],
    sizeId: "small",
    contentId: "ready",
    speedId: "standard",
  };
  const costOf = (inp: EstimateInput) =>
    getLocalizedEstimate(calculateEstimate(inp), currency).startingTotal;
  const starterCost = costOf(starterInput);

  if (cap < starterCost) {
    const est = calculateEstimate(starterInput);
    const loc = getLocalizedEstimate(est, currency);
    return {
      status: "below-starter",
      input: starterInput,
      estimate: est,
      localized: loc,
      remaining: 0,
      shortfall: starterCost - cap,
      deferredItems: [],
      headline: `Starter Website starts at ${formatAmount(starterCost, currency)}`,
      note: `You don't pay it all upfront — the 40% kickoff milestone is ${formatAmount(loc.milestones[0].amount, currency)}, with the rest split at preview (30%) and launch (30%).`,
    };
  }

  const orderedTypes = [...PROJECT_TYPES].sort((a, b) => a.basePrice - b.basePrice);
  const deferredItems: string[] = [];
  let chosenType: ProjectTypeId = "website";
  let wasDowngraded = false;

  if (preferredGoal === "auto") {
    for (const t of orderedTypes) {
      if (costOf({ ...starterInput, typeId: t.id }) <= cap) {
        chosenType = t.id;
      }
    }
  } else {
    const goalCost = costOf({ ...starterInput, typeId: preferredGoal });
    if (goalCost <= cap) {
      chosenType = preferredGoal;
    } else {
      wasDowngraded = true;
      const goalObj = PROJECT_TYPES.find((t) => t.id === preferredGoal);
      if (goalObj) {
        deferredItems.push(
          `Upgrade to ${goalObj.label} (starts at ${formatAmount(goalCost, currency)})`
        );
      }
      chosenType = "website";
    }
  }

  const candidate: EstimateInput = {
    typeId: chosenType,
    features: [],
    sizeId: "small",
    contentId: "ready",
    speedId: "standard",
  };

  // First try user-prioritized features
  for (const fId of preferredFeatures) {
    const feat = FEATURE_OPTIONS.find((f) => f.id === fId);
    if (!feat || feat.includedIn?.includes(chosenType)) continue;
    const trial: EstimateInput = {
      ...candidate,
      features: [...candidate.features, fId],
    };
    if (costOf(trial) <= cap) {
      candidate.features = trial.features;
    } else {
      const { amount } = getFeaturePrice(feat, chosenType);
      const displayAmt = currency === "PKR" ? convertUsdToPkr(amount) : amount;
      deferredItems.push(`${feat.shortLabel} (+${formatAmount(displayAmt, currency)})`);
    }
  }

  // If user didn't pick specific extras, smartly add high-value extras within budget
  if (preferredFeatures.length === 0) {
    const mediumTrial: EstimateInput = { ...candidate, sizeId: "medium" };
    if (costOf(mediumTrial) <= cap) candidate.sizeId = "medium";

    const smartExtras: FeatureId[] =
      chosenType === "ecommerce" ? ["seo", "cms"] : ["seo", "cms"];
    for (const fId of smartExtras) {
      const trial: EstimateInput = {
        ...candidate,
        features: [...candidate.features, fId],
      };
      if (costOf(trial) <= cap) candidate.features = trial.features;
    }
  } else {
    // Expand to medium size if room remains after adding preferred features
    const mediumTrial: EstimateInput = { ...candidate, sizeId: "medium" };
    if (costOf(mediumTrial) <= cap) candidate.sizeId = "medium";
  }

  const est = calculateEstimate(candidate);
  const loc = getLocalizedEstimate(est, currency);
  const remaining = Math.max(0, cap - loc.startingTotal);
  const isPhased = wasDowngraded || deferredItems.length > 0;

  return {
    status: isPhased ? "phased" : "fit",
    input: candidate,
    estimate: est,
    localized: loc,
    remaining,
    shortfall: 0,
    deferredItems,
    headline: isPhased
      ? `Phase 1 fit: ${est.type.label} (${formatAmount(loc.startingTotal, currency)})`
      : `Best fit: ${est.type.label} · ${est.size.label}`,
    note: isPhased
      ? `Fits inside your ${formatAmount(cap, currency)} cap today while keeping the rest queued for Phase 2 on the same codebase.`
      : remaining > 0
        ? `Starts at ${formatAmount(loc.startingTotal, currency)} — leaves ${formatAmount(remaining, currency)} buffer for extra tweaks, domain, or hosting.`
        : `Matches your ${formatAmount(cap, currency)} starting budget cleanly.`,
  };
}

export interface PhasedSplit {
  phase1Input: EstimateInput;
  phase1Items: string[];
  phase2Items: string[];
  phase2ExtraTimeline: string;
}

export function buildPhasedSplit(input: EstimateInput): PhasedSplit | null {
  const fullEst = calculateEstimate(input);
  const paidFeatures = fullEst.selectedFeatures.filter(
    (f) => !f.includedIn?.includes(input.typeId)
  );
  const hasExtras =
    paidFeatures.length > 0 ||
    input.sizeId !== "small" ||
    input.contentId !== "ready" ||
    input.speedId === "rush";

  if (!hasExtras && input.typeId === "website") return null;

  const phase1Input: EstimateInput = hasExtras
    ? {
        typeId: input.typeId,
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      }
    : {
        typeId: "website",
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      };

  const p1Est = calculateEstimate(phase1Input);
  const phase1Items = [
    `${p1Est.type.label} (${p1Est.size.rangeLabel})`,
    "Mobile-first layout, basic SEO & SSL",
    p1Est.type.id === "ecommerce"
      ? "Core catalog, cart & COD / checkout"
      : p1Est.type.id === "mvp"
        ? "Core login, database & primary workflow"
        : "Contact form & WhatsApp link",
  ];

  const phase2Items: string[] = [];
  if (!hasExtras) {
    phase2Items.push(`Full upgrade to ${fullEst.type.label} on the same codebase`);
  } else {
    for (const f of paidFeatures) phase2Items.push(f.label);
    if (input.sizeId !== "small") {
      phase2Items.push(`Expand to ${fullEst.size.label} (${fullEst.size.rangeLabel})`);
    }
    if (input.contentId !== "ready") {
      phase2Items.push(fullEst.content.label);
    }
    if (input.speedId === "rush") {
      phase2Items.push("Priority rush sprint (skipped by splitting into phases)");
    }
  }

  const extraDays = Math.max(3, fullEst.maxDays - p1Est.minDays);
  const phase2ExtraTimeline =
    extraDays <= 7 ? "~1 week later" : `~${Math.ceil(extraDays / 7)} weeks later`;

  return {
    phase1Input,
    phase1Items,
    phase2Items,
    phase2ExtraTimeline,
  };
}

export interface DeadlineCheckResult {
  status: "past" | "too-tight" | "needs-rush" | "fits-standard";
  daysUntilTarget: number;
  targetLabel: string;
  kickoffLabel: string;
  kickoffDate: Date;
  stdTimeline: string;
  rushTimeline: string;
  rushExtraUsd: number;
}

export function getKickoffForDeadline(
  input: EstimateInput,
  targetDateStr: string,
  anchorDate: Date | null
): DeadlineCheckResult | null {
  if (!anchorDate || !/^\d{4}-\d{2}-\d{2}$/.test(targetDateStr)) return null;
  const [y, m, d] = targetDateStr.split("-").map((v) => parseInt(v, 10));
  const target = new Date(y, m - 1, d);
  if (Number.isNaN(target.getTime())) return null;

  const todayStart = new Date(
    anchorDate.getFullYear(),
    anchorDate.getMonth(),
    anchorDate.getDate()
  );
  const daysUntilTarget = Math.round(
    (target.getTime() - todayStart.getTime()) / 86400000
  );

  const stdEst = calculateEstimate({ ...input, speedId: "standard" });
  const rushEst = calculateEstimate({ ...input, speedId: "rush" });
  const rushExtraUsd = Math.max(0, rushEst.min - stdEst.min);
  const targetLabel = formatShortDate(target);

  if (daysUntilTarget <= 0) {
    return {
      status: "past",
      daysUntilTarget,
      targetLabel,
      kickoffLabel: formatShortDate(todayStart),
      kickoffDate: todayStart,
      stdTimeline: stdEst.timeline,
      rushTimeline: rushEst.timeline,
      rushExtraUsd,
    };
  }

  if (daysUntilTarget >= stdEst.maxDays) {
    const kickoffDate = new Date(target.getTime() - stdEst.maxDays * 86400000);
    return {
      status: "fits-standard",
      daysUntilTarget,
      targetLabel,
      kickoffLabel: formatShortDate(kickoffDate),
      kickoffDate,
      stdTimeline: stdEst.timeline,
      rushTimeline: rushEst.timeline,
      rushExtraUsd,
    };
  }

  if (daysUntilTarget >= rushEst.minDays) {
    const rawKickoff = new Date(target.getTime() - rushEst.maxDays * 86400000);
    const kickoffDate = rawKickoff < todayStart ? todayStart : rawKickoff;
    return {
      status: "needs-rush",
      daysUntilTarget,
      targetLabel,
      kickoffLabel: formatShortDate(kickoffDate),
      kickoffDate,
      stdTimeline: stdEst.timeline,
      rushTimeline: rushEst.timeline,
      rushExtraUsd,
    };
  }

  return {
    status: "too-tight",
    daysUntilTarget,
    targetLabel,
    kickoffLabel: formatShortDate(todayStart),
    kickoffDate: todayStart,
    stdTimeline: stdEst.timeline,
    rushTimeline: rushEst.timeline,
    rushExtraUsd,
  };
}

export type ThirdPartyDomain = "com" | "pk" | "owned";
export type ThirdPartyHosting = "free" | "pro" | "shopify" | "owned";
export type ThirdPartyEmail = "none" | "one";

export interface ThirdPartyCostEstimate {
  lines: Array<{ label: string; amount: number; cadence: string }>;
  yearOneTotal: number;
}

export function estimateThirdPartyYearOne(
  opts: {
    domain: ThirdPartyDomain;
    hosting: ThirdPartyHosting;
    email: ThirdPartyEmail;
  },
  currency: CurrencyCode
): ThirdPartyCostEstimate {
  const isPkr = currency === "PKR";
  const domainAmt =
    opts.domain === "owned"
      ? 0
      : opts.domain === "pk"
        ? isPkr
          ? 3500
          : 12
        : isPkr
          ? 3500
          : 12;
  const domainLabel =
    opts.domain === "owned"
      ? "Domain (already owned)"
      : opts.domain === "pk"
        ? ".pk / .com.pk (PKNIC avg/yr)"
        : ".com domain (yearly)";

  const hostingMonthlyUsd =
    opts.hosting === "shopify" ? 29 : opts.hosting === "pro" ? 20 : 0;
  const hostingYear = isPkr
    ? hostingMonthlyUsd * 12 * USD_TO_PKR_RATE
    : hostingMonthlyUsd * 12;
  const hostingLabel =
    opts.hosting === "owned"
      ? "Hosting (already owned)"
      : opts.hosting === "free"
        ? "Vercel starter tier"
        : opts.hosting === "pro"
          ? "Managed Pro hosting (~$20/mo)"
          : "Shopify Basic (~$29/mo)";

  const emailYear =
    opts.email === "one" ? (isPkr ? 6 * 12 * USD_TO_PKR_RATE : 6 * 12) : 0;
  const emailLabel =
    opts.email === "one" ? "1 custom email inbox (~$6/mo)" : "Email (existing Gmail)";

  const lines = [
    { label: "Daurix monthly retainer", amount: 0, cadence: "/yr" },
    { label: domainLabel, amount: domainAmt, cadence: "/yr" },
    { label: hostingLabel, amount: hostingYear, cadence: "/yr" },
    { label: emailLabel, amount: emailYear, cadence: "/yr" },
  ];

  return {
    lines,
    yearOneTotal: domainAmt + hostingYear + emailYear,
  };
}

export interface ReadinessItem {
  id: string;
  label: string;
}

export function getReadinessItems(
  typeId: ProjectTypeId,
  buildMode: BuildMode = "new"
): ReadinessItem[] {
  const items: ReadinessItem[] = [
    { id: "brand", label: "Logo & brand colors (or rough preference)" },
    { id: "copy", label: "Page text or bullet-point notes" },
    typeId === "ecommerce"
      ? { id: "media", label: "Product photos, prices & delivery cities" }
      : { id: "media", label: "Real business photos or screenshots" },
    { id: "domain", label: "Domain name chosen or already owned" },
    typeId === "ecommerce"
      ? { id: "payment", label: "COD / bank / Safepay / PayFast account ready" }
      : { id: "payment", label: "Contact email & WhatsApp number ready" },
  ];
  if (buildMode === "redesign") {
    items.push({ id: "access", label: "Current website & domain login access" });
  } else {
    items.push({ id: "refs", label: "1–2 reference websites you like" });
  }
  return items;
}
