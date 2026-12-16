"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "next-view-transitions";
import {
  Rocket,
  ShoppingBag,
  Building2,
  Cpu,
  Check,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Globe,
  FileText,
  Bot,
  Copy,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";

interface Step {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  options: Option[];
}

interface Option {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  multiplier: number;
  basePrice?: number;
}

const STEPS: Step[] = [
  {
    id: "type",
    shortLabel: "Type",
    title: "What do you want to build?",
    subtitle: "Pick the option that best matches your project.",
    options: [
      {
        id: "website",
        label: "Business Website",
        description: "Clean, fast site to showcase your company and capture leads.",
        icon: Building2,
        basePrice: 60,
        multiplier: 1,
      },
      {
        id: "ecommerce",
        label: "Online Store",
        description: "Custom shop with product catalog, cart, and card checkout.",
        icon: ShoppingBag,
        basePrice: 250,
        multiplier: 1,
      },
      {
        id: "mvp",
        label: "Startup MVP / Web App",
        description: "Version 1 software product with accounts and dashboards.",
        icon: Rocket,
        basePrice: 550,
        multiplier: 1,
      },
      {
        id: "custom",
        label: "Custom Portal or Tool",
        description: "Booking system, client dashboard, or internal workflow app.",
        icon: Cpu,
        basePrice: 400,
        multiplier: 1,
      },
    ],
  },
  {
    id: "features",
    shortLabel: "Features",
    title: "Which features should we include?",
    subtitle: "Select any add-ons you need (or skip if you just need the basics).",
    options: [
      {
        id: "auth",
        label: "User Login & Accounts",
        description: "Sign-up, password reset, and private member or client pages.",
        icon: ShieldCheck,
        multiplier: 0.2,
      },
      {
        id: "payments",
        label: "Online Payments",
        description: "Accept cards, one-time orders, or monthly subscriptions.",
        icon: Zap,
        multiplier: 0.25,
      },
      {
        id: "ai",
        label: "AI Assistant or Search",
        description: "Smart chat help, document Q&A, or automated workflows.",
        icon: Bot,
        multiplier: 0.35,
      },
      {
        id: "cms",
        label: "Blog & Easy Editing",
        description: "Update pages, images, and blog posts easily without coding.",
        icon: FileText,
        multiplier: 0.15,
      },
    ],
  },
  {
    id: "complexity",
    shortLabel: "Stage",
    title: "Which package level fits your stage?",
    subtitle: "Choose the size and polish level you want for launch.",
    options: [
      {
        id: "starter",
        label: "Starter Launch",
        description: "Focused, clean build to get online and start winning clients fast.",
        icon: Rocket,
        multiplier: 1,
      },
      {
        id: "growth",
        label: "Growth Package",
        description: "Extra custom pages, third-party tools, SEO setup, and analytics.",
        icon: Globe,
        multiplier: 1.4,
      },
      {
        id: "scale",
        label: "Full Product Build",
        description: "Custom multi-role dashboards, heavy integrations, and priority care.",
        icon: ShieldCheck,
        multiplier: 2,
      },
    ],
  },
];

const VALID_TYPES = new Set(["website", "ecommerce", "mvp", "custom"]);

export default function ProjectPlanner() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") || "";
  const initialType = VALID_TYPES.has(typeParam) ? typeParam : "";

  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string[]>>(() => ({
    type: initialType ? [initialType] : [],
    features: [],
    complexity: [],
  }));
  const [isFinished, setIsFinished] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleOption = (
    stepId: string,
    optionId: string,
    isSingle: boolean = false
  ) => {
    setSelections((prev) => {
      const current = prev[stepId];
      if (isSingle) return { ...prev, [stepId]: [optionId] };

      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return { ...prev, [stepId]: next };
    });
  };

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const resetPlanner = () => {
    setSelections({ type: [], features: [], complexity: [] });
    setCurrentStep(0);
    setIsFinished(false);
    setCopied(false);
  };

  const calculateResults = () => {
    const type = STEPS[0].options.find((o) => o.id === selections.type[0]);
    if (!type) {
      return {
        min: 0,
        max: 0,
        timeline: "",
        typeLabel: "",
        featureLabels: [] as string[],
        stageLabel: "",
      };
    }

    let totalMultiplier = 1;
    const featureLabels: string[] = [];
    selections.features.forEach((fId) => {
      const feature = STEPS[1].options.find((o) => o.id === fId);
      if (feature) {
        totalMultiplier += feature.multiplier;
        featureLabels.push(feature.label);
      }
    });

    const complexity = STEPS[2].options.find(
      (o) => o.id === selections.complexity[0]
    );
    if (complexity) totalMultiplier *= complexity.multiplier;

    const base = type.basePrice || 60;
    const finalPrice = base * totalMultiplier;
    const unit = finalPrice < 300 ? 10 : 25;
    const min = Math.max(base, Math.round((finalPrice * 0.95) / unit) * unit);
    const max = Math.max(
      min + (finalPrice < 200 ? 30 : 100),
      Math.round((finalPrice * 1.35) / unit) * unit
    );

    let timeline = "1–2 weeks";
    if (type.id !== "website" || totalMultiplier > 1.25) timeline = "2–4 weeks";
    if (totalMultiplier > 1.6) timeline = "4–6 weeks";
    if (totalMultiplier > 2.2) timeline = "6–8 weeks";

    return {
      min,
      max,
      timeline,
      typeLabel: type.label,
      featureLabels,
      stageLabel: complexity?.label || "Starter Launch",
    };
  };

  const results = calculateResults();
  const activeStep = STEPS[currentStep];
  const isFeaturesStep = activeStep.id === "features";
  const canProceed =
    isFeaturesStep || selections[activeStep.id].length > 0;

  const summaryText = `Project Type: ${results.typeLabel} (${results.stageLabel})${
    results.featureLabels.length > 0
      ? ` | Features: ${results.featureLabels.join(", ")}`
      : ""
  } | Estimated Budget: $${results.min.toLocaleString()}–$${results.max.toLocaleString()} | Estimated Timeline: ${results.timeline}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-10 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]">
      {!isFinished ? (
        <div key={activeStep.id} className="space-y-8 animate-panel-in">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] block mb-2">
                Step 0{currentStep + 1} / 0{STEPS.length}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                {activeStep.title}
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                {activeStep.subtitle}
              </p>
            </div>

            <nav
              className="flex items-center gap-2"
              aria-label="Planner steps"
            >
              {STEPS.map((s, idx) => {
                const isReachable =
                  idx <= currentStep || selections.type.length > 0;
                const isCurrent = idx === currentStep;
                const isComplete = idx < currentStep;
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={!isReachable}
                    onClick={() => isReachable && setCurrentStep(idx)}
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Step ${idx + 1}: ${s.shortLabel}`}
                    className={`group flex flex-col items-start gap-1 py-1.5 min-w-[56px] sm:min-w-[68px] text-left transition-opacity ${
                      isReachable
                        ? "cursor-pointer"
                        : "cursor-not-allowed opacity-45"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-full rounded-sm transition-colors ${
                        isCurrent || isComplete
                          ? "bg-[#0F172A]"
                          : "bg-[#CBD5E1] group-hover:bg-[#94A3B8]"
                      }`}
                    />
                    <span
                      className={`text-[11px] font-medium ${
                        isCurrent ? "text-[#0F172A] font-semibold" : "text-[#475569]"
                      }`}
                    >
                      {idx + 1}. {s.shortLabel}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeStep.options.map((option) => {
              const isSelected = selections[activeStep.id].includes(option.id);
              const Icon = option.icon;

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    toggleOption(
                      activeStep.id,
                      option.id,
                      activeStep.id !== "features"
                    )
                  }
                  className={`flex items-start gap-4 p-5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[#0F172A] border-[#0F172A] text-white shadow-[0_16px_32px_-16px_rgba(15,23,42,0.45)]"
                      : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A] hover:bg-white"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-lg shrink-0 ${
                      isSelected
                        ? "bg-white text-[#0F172A]"
                        : "bg-white border border-[#CBD5E1] text-[#0F172A]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3
                        className={`font-display font-semibold text-base ${
                          isSelected ? "text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {option.label}
                      </h3>
                      {option.basePrice !== undefined && (
                        <span
                          className={`font-mono tabular-nums text-xs font-semibold whitespace-nowrap shrink-0 ${
                            isSelected ? "text-[#E2E8F0]" : "text-[#475569]"
                          }`}
                        >
                          From ${option.basePrice}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs md:text-sm mt-1 leading-relaxed ${
                        isSelected ? "text-white/85" : "text-[#475569]"
                      }`}
                    >
                      {option.description}
                    </p>
                  </div>
                  {isSelected && (
                    <Check className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {results.min > 0 && (
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">
                  Live Running Estimate:
                </span>{" "}
                {results.typeLabel}
                {results.featureLabels.length > 0
                  ? ` + ${results.featureLabels.length} add-on${
                      results.featureLabels.length > 1 ? "s" : ""
                    }`
                  : ""}
              </div>
              <div className="flex items-center gap-3 font-mono tabular-nums text-xs font-semibold text-[#0F172A]">
                <span>
                  ${results.min.toLocaleString()}–${results.max.toLocaleString()}
                </span>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#475569]">{results.timeline}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-6 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0F172A] disabled:opacity-0 inline-flex items-center gap-1.5 min-h-[44px] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={!canProceed}
              className="px-6 py-3 bg-[#0F172A] hover:bg-[#334155] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[44px] cursor-pointer whitespace-nowrap"
            >
              <span>
                {currentStep === STEPS.length - 1
                  ? "See Your Estimate"
                  : "Continue"}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8 py-4 animate-panel-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <span className="text-xs font-semibold text-[#475569] block mb-2">
                Your Custom Estimate
              </span>
              <h2 className="font-display text-3xl font-bold text-[#0F172A]">
                {results.typeLabel} · {results.stageLabel}
              </h2>
              {results.featureLabels.length > 0 && (
                <p className="text-xs text-[#475569] mt-2">
                  Included extras: {results.featureLabels.join(" · ")}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsFinished(false)}
                className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer"
              >
                Adjust Choices
              </button>
              <button
                type="button"
                onClick={resetPlanner}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Start Over</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 md:p-8 bg-[#1E293B] text-white rounded-xl border border-[#334155]">
              <span className="text-xs font-medium text-[#E2E8F0] block mb-2">
                Estimated Project Budget
              </span>
              <div className="font-mono tabular-nums text-3xl md:text-4xl font-semibold text-white">
                ${results.min.toLocaleString()} – ${results.max.toLocaleString()}
              </div>
              <p className="text-xs text-white/80 mt-2">
                Includes clean design, development, mobile testing, and live launch.
              </p>
            </div>

            <div className="p-6 md:p-8 bg-[#F8FAFC] rounded-xl border border-[#CBD5E1]">
              <span className="text-xs font-medium text-[#475569] block mb-2">
                Estimated Launch Time
              </span>
              <div className="font-mono tabular-nums text-3xl md:text-4xl font-semibold text-[#0F172A]">
                {results.timeline}
              </div>
              <p className="text-xs text-[#475569] mt-2">
                With weekly live preview links so you can review every step.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={`/contact?source=planner&type=${encodeURIComponent(
                selections.type[0] || "website"
              )}&scope=${encodeURIComponent(summaryText)}`}
              className="px-6 py-3.5 bg-[#0F172A] hover:bg-[#334155] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap min-h-[46px]"
            >
              Send Estimate &amp; Book a Chat
            </Link>
            <button
              type="button"
              onClick={handleCopySummary}
              className="px-5 py-3.5 bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-sm font-semibold rounded-lg border border-[#CBD5E1] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[46px] cursor-pointer"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? "Copied!" : "Copy Summary"}</span>
            </button>
            <Link
              href="/portfolio"
              className="px-5 py-3.5 text-[#475569] hover:text-[#0F172A] text-sm font-semibold transition-colors inline-flex items-center justify-center whitespace-nowrap min-h-[46px]"
            >
              See Our Work
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
