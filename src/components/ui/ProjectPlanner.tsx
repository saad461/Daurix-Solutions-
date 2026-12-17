"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  ChevronDown,
  ChevronUp,
  AlertCircle,
  ShieldCheck,
  Zap,
  Globe,
  FileText,
  Bot,
  Search,
  Copy,
  RotateCcw,
  Link2,
  Printer,
  ArrowRight,
  MessageCircle,
  Bookmark,
  BookmarkCheck,
  X,
  Pencil,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import {
  PROJECT_TYPES,
  FEATURE_OPTIONS,
  SIZE_OPTIONS,
  CONTENT_OPTIONS,
  SPEED_OPTIONS,
  PLANNER_PRESETS,
  START_WINDOW_OPTIONS,
  calculateEstimate,
  getFeaturePrice,
  getLocalizedEstimate,
  getPaidFeatureCount,
  buildLeanerOption,
  buildPhasedSplit,
  getLaunchDateWindow,
  getKickoffForDeadline,
  getExcludedScopeItems,
  getReadinessItems,
  sanitizeWebsiteUrl,
  formatShortDate,
  isValidProjectType,
  isValidFeature,
  isValidSize,
  isValidContent,
  isValidSpeed,
  type BuildMode,
  type EstimateInput,
  type ProjectTypeId,
  type FeatureId,
  type SizeId,
  type ContentId,
  type SpeedId,
  type StartWindowId,
  type LineItemKind,
} from "@/lib/pricing";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { ReverseBudgetPanel } from "@/components/ui/ReverseBudgetPanel";
import {
  PhasedSplitCard,
  ReadinessChecklist,
  RunningCostEstimator,
} from "@/components/ui/ProposalAddons";
import {
  SavedEstimatesCompare,
  getConfigSignature,
  type SavedEstimate,
} from "@/components/ui/SavedEstimatesCompare";
import {
  USD_TO_PKR_RATE,
  formatAmount,
  formatPrice,
  formatRangeAmounts,
  isValidCurrency,
} from "@/lib/currency";
import { copyTextToClipboard } from "@/lib/clipboard";
import { PROJECT_PREVIEWS } from "@/lib/advisor/knowledge";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";

const DRAFT_STORAGE_KEY = "daurix_planner_draft_v2";
const SAVED_STORAGE_KEY = "daurix_planner_saved_v1";
const MAX_SAVED_ESTIMATES = 3;

const SORTED_PROJECT_TYPES = [...PROJECT_TYPES].sort(
  (a, b) => a.basePrice - b.basePrice
);

const TYPE_ICONS: Record<ProjectTypeId, LucideIcon> = {
  website: Building2,
  ecommerce: ShoppingBag,
  mvp: Rocket,
  custom: Cpu,
};

const FEATURE_ICONS: Record<FeatureId, LucideIcon> = {
  auth: ShieldCheck,
  payments: Zap,
  cms: FileText,
  ai: Bot,
  seo: Search,
  multilingual: Globe,
};

const STEP_META = [
  {
    id: "type",
    shortLabel: "Type",
    title: "What do you want to build?",
    subtitle: "Pick a core package below, or start from a proven preset.",
  },
  {
    id: "features",
    shortLabel: "Features",
    title: "Which add-ons do you need?",
    subtitle:
      "Select any extras (or skip ahead for the essentials). Features already in your base package show as Included.",
  },
  {
    id: "size",
    shortLabel: "Size",
    title: "How big is the project?",
    subtitle: "Estimate roughly how many pages or screens you need for launch.",
  },
  {
    id: "polish",
    shortLabel: "Speed",
    title: "Content readiness & timeline",
    subtitle:
      "Tell us if your text is ready and whether you need a priority sprint.",
  },
] as const;

const KIND_TO_STEP: Record<LineItemKind, number> = {
  type: 0,
  feature: 1,
  size: 2,
  content: 3,
  speed: 3,
};

const TYPE_CODES: Record<ProjectTypeId, string> = {
  website: "WEB",
  ecommerce: "STR",
  custom: "CUS",
  mvp: "MVP",
};

interface PlannerDraft {
  typeId: ProjectTypeId | "";
  features: FeatureId[];
  sizeId: SizeId;
  contentId: ContentId;
  speedId: SpeedId;
  currentStep: number;
  projectName?: string;
  projectNote?: string;
  buildMode?: BuildMode;
  existingUrl?: string;
}

function parseParams(params: URLSearchParams) {
  const hasPlannerParams = Boolean(
    params.get("type") ||
      params.get("features") ||
      params.get("size") ||
      params.get("content") ||
      params.get("speed") ||
      params.get("view") ||
      params.get("name")
  );
  const typeRaw = params.get("type") || "";
  const typeId: ProjectTypeId | "" = isValidProjectType(typeRaw) ? typeRaw : "";
  const features: FeatureId[] = (params.get("features") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(isValidFeature);
  const sizeRaw = params.get("size") || "small";
  const sizeId: SizeId = isValidSize(sizeRaw) ? sizeRaw : "small";
  const contentRaw = params.get("content") || "ready";
  const contentId: ContentId = isValidContent(contentRaw) ? contentRaw : "ready";
  const speedRaw = params.get("speed") || "standard";
  const speedId: SpeedId = isValidSpeed(speedRaw) ? speedRaw : "standard";
  const buildMode: BuildMode =
    params.get("mode") === "redesign" ? "redesign" : "new";
  const isFinished = params.get("view") === "result" && Boolean(typeId);
  const projectName = (params.get("name") || "").trim().slice(0, 60);
  return {
    hasPlannerParams,
    typeId,
    features,
    sizeId,
    contentId,
    speedId,
    buildMode,
    isFinished,
    projectName,
  };
}

function buildQuoteRef(input: EstimateInput): string {
  const sizeChar = input.sizeId[0].toUpperCase();
  const speedChar = input.speedId === "rush" ? "R" : "S";
  const featCount = new Set(input.features).size;
  return `DRX-${TYPE_CODES[input.typeId]}-${sizeChar}${speedChar}${featCount}`;
}

function normalizeSavedEstimates(raw: unknown): SavedEstimate[] {
  if (!Array.isArray(raw)) return [];
  const valid: SavedEstimate[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Partial<SavedEstimate>;
    const inp = rec.input as Partial<EstimateInput> | undefined;
    if (!inp || !inp.typeId || !isValidProjectType(inp.typeId)) continue;
    const cleanInput: EstimateInput = {
      typeId: inp.typeId,
      features: Array.isArray(inp.features)
        ? inp.features.filter(isValidFeature)
        : [],
      sizeId: inp.sizeId && isValidSize(inp.sizeId) ? inp.sizeId : "small",
      contentId:
        inp.contentId && isValidContent(inp.contentId) ? inp.contentId : "ready",
      speedId: inp.speedId && isValidSpeed(inp.speedId) ? inp.speedId : "standard",
    };
    const sig = getConfigSignature(cleanInput);
    if (seen.has(sig)) continue;
    seen.add(sig);
    valid.push({
      id: typeof rec.id === "string" && rec.id ? rec.id : sig,
      label: typeof rec.label === "string" ? rec.label.slice(0, 60) : "",
      input: cleanInput,
    });
    if (valid.length >= MAX_SAVED_ESTIMATES) break;
  }
  return valid;
}

export default function ProjectPlanner() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [initialParsed] = useState(() =>
    parseParams(new URLSearchParams(searchKey))
  );

  const { currency, setCurrency } = useCurrency();
  const [plannerMode, setPlannerMode] = useState<"scope" | "budget">("scope");
  const [typeId, setTypeId] = useState<ProjectTypeId | "">(initialParsed.typeId);
  const [features, setFeatures] = useState<FeatureId[]>(initialParsed.features);
  const [sizeId, setSizeId] = useState<SizeId>(initialParsed.sizeId);
  const [contentId, setContentId] = useState<ContentId>(initialParsed.contentId);
  const [speedId, setSpeedId] = useState<SpeedId>(initialParsed.speedId);
  const [buildMode, setBuildMode] = useState<BuildMode>(initialParsed.buildMode);
  const [existingUrl, setExistingUrl] = useState<string>("");
  const [expandedFeatures, setExpandedFeatures] = useState<FeatureId[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(initialParsed.isFinished);
  const [projectName, setProjectName] = useState<string>(initialParsed.projectName);
  const [projectNote, setProjectNote] = useState<string>("");
  const [scheduleMode, setScheduleMode] = useState<"start" | "deadline">("start");
  const [startWindow, setStartWindow] = useState<StartWindowId>("flexible");
  const [targetDate, setTargetDate] = useState<string>("");
  const [checkedReadiness, setCheckedReadiness] = useState<string[]>([]);
  const [today, setToday] = useState<Date | null>(null);
  const [restoredDraft, setRestoredDraft] = useState(false);
  const [savedEstimates, setSavedEstimates] = useState<SavedEstimate[]>([]);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const plannerTopRef = useRef<HTMLDivElement>(null);
  const lastAppliedSearchRef = useRef(searchKey);
  const appliedUrlCurrencyRef = useRef("");

  // Capture client date after hydration for target launch dates & print header
  useEffect(() => {
    const rafId = requestAnimationFrame(() => setToday(new Date()));
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Apply currency query param once per distinct value so manual toggle stays sticky
  const urlCurrency = (searchParams.get("currency") || "").toUpperCase();
  useEffect(() => {
    if (!isValidCurrency(urlCurrency) || appliedUrlCurrencyRef.current === urlCurrency) {
      return;
    }
    appliedUrlCurrencyRef.current = urlCurrency;
    const rafId = requestAnimationFrame(() => setCurrency(urlCurrency));
    return () => cancelAnimationFrame(rafId);
  }, [urlCurrency, setCurrency]);

  // Live-sync incoming URL params when clicking an Advisor link while already on /plan
  useEffect(() => {
    if (searchKey === lastAppliedSearchRef.current) return;
    lastAppliedSearchRef.current = searchKey;
    const parsed = parseParams(new URLSearchParams(searchKey));
    if (!parsed.hasPlannerParams) return;
    const rafId = requestAnimationFrame(() => {
      if (parsed.typeId) setTypeId(parsed.typeId);
      setFeatures(parsed.features);
      setSizeId(parsed.sizeId);
      setContentId(parsed.contentId);
      setSpeedId(parsed.speedId);
      setBuildMode(parsed.buildMode);
      setPlannerMode("scope");
      setIsFinished(parsed.isFinished);
      if (!parsed.isFinished) setCurrentStep(0);
      if (parsed.projectName) setProjectName(parsed.projectName);
      setRestoredDraft(false);
      plannerTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(rafId);
  }, [searchKey]);

  // Restore saved comparison estimates from localStorage
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(SAVED_STORAGE_KEY);
        if (!raw) return;
        setSavedEstimates(normalizeSavedEstimates(JSON.parse(raw)));
      } catch {
        // Ignore storage read errors
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Restore saved draft if visitor opened /plan directly without URL params
  useEffect(() => {
    if (initialParsed.hasPlannerParams) return;
    const rafId = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (!raw) return;
        const draft = JSON.parse(raw) as Partial<PlannerDraft>;
        if (draft.typeId && isValidProjectType(draft.typeId)) {
          setTypeId(draft.typeId);
          setFeatures(
            Array.isArray(draft.features)
              ? draft.features.filter(isValidFeature)
              : []
          );
          if (draft.sizeId && isValidSize(draft.sizeId)) setSizeId(draft.sizeId);
          if (draft.contentId && isValidContent(draft.contentId))
            setContentId(draft.contentId);
          if (draft.speedId && isValidSpeed(draft.speedId))
            setSpeedId(draft.speedId);
          if (typeof draft.projectName === "string")
            setProjectName(draft.projectName.slice(0, 60));
          if (typeof draft.projectNote === "string")
            setProjectNote(draft.projectNote.slice(0, 180));
          if (draft.buildMode === "redesign" || draft.buildMode === "new")
            setBuildMode(draft.buildMode);
          if (typeof draft.existingUrl === "string")
            setExistingUrl(sanitizeWebsiteUrl(draft.existingUrl));
          if (
            typeof draft.currentStep === "number" &&
            draft.currentStep >= 0 &&
            draft.currentStep < STEP_META.length
          ) {
            setCurrentStep(draft.currentStep);
          }
          setRestoredDraft(true);
        }
      } catch {
        // Ignore storage read errors
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [initialParsed.hasPlannerParams]);

  // Persist draft whenever selections change
  useEffect(() => {
    if (!typeId) return;
    try {
      const draft: PlannerDraft = {
        typeId,
        features,
        sizeId,
        contentId,
        speedId,
        currentStep,
        projectName,
        projectNote,
        buildMode,
        existingUrl:
          buildMode === "redesign" ? sanitizeWebsiteUrl(existingUrl) : "",
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage write errors
    }
  }, [
    typeId,
    features,
    sizeId,
    contentId,
    speedId,
    currentStep,
    projectName,
    projectNote,
    buildMode,
    existingUrl,
  ]);

  const currentInput: EstimateInput | null = useMemo(() => {
    if (!typeId) return null;
    return { typeId, features, sizeId, contentId, speedId };
  }, [typeId, features, sizeId, contentId, speedId]);

  const estimate = useMemo(() => {
    if (!currentInput) return null;
    return calculateEstimate(currentInput);
  }, [currentInput]);

  const todayIso = today
    ? `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
    : "";

  const launchWindow = useMemo(() => {
    if (!estimate) return null;
    return getLaunchDateWindow(estimate, startWindow, today);
  }, [estimate, startWindow, today]);

  const deadlineCheck = useMemo(() => {
    if (scheduleMode !== "deadline" || !currentInput || !targetDate) return null;
    return getKickoffForDeadline(currentInput, targetDate, today);
  }, [scheduleMode, currentInput, targetDate, today]);

  const effectiveStartDate =
    scheduleMode === "deadline"
      ? deadlineCheck && deadlineCheck.status !== "past"
        ? deadlineCheck.kickoffDate
        : null
      : (launchWindow?.startDate ?? null);

  const readinessItems = useMemo(
    () => (estimate ? getReadinessItems(estimate.type.id, buildMode) : []),
    [estimate, buildMode]
  );

  const readinessSummary = useMemo(() => {
    if (checkedReadiness.length === 0 || readinessItems.length === 0) {
      return undefined;
    }
    const ready = readinessItems.filter((item) =>
      checkedReadiness.includes(item.id)
    );
    if (ready.length === 0) return undefined;
    return `Readiness: ${ready.length}/${readinessItems.length} ready (${ready.map((i) => i.label).join("; ")})`;
  }, [checkedReadiness, readinessItems]);

  const launchDateLabel =
    scheduleMode === "deadline" && deadlineCheck && deadlineCheck.status !== "past"
      ? `need live by ${deadlineCheck.targetLabel}, start by ${deadlineCheck.kickoffLabel}`
      : launchWindow
        ? `target launch: ${launchWindow.rangeLabel}`
        : undefined;

  const localized = useMemo(() => {
    if (!estimate) return null;
    return getLocalizedEstimate(estimate, currency, {
      projectName,
      projectNote,
      launchDateLabel,
      buildMode,
      existingUrl,
      readinessSummary,
    });
  }, [
    estimate,
    currency,
    projectName,
    projectNote,
    launchDateLabel,
    buildMode,
    existingUrl,
    readinessSummary,
  ]);

  const paidFeatureCount = estimate ? getPaidFeatureCount(estimate) : 0;

  const leaner = useMemo(() => {
    if (!currentInput || !localized) return null;
    const option = buildLeanerOption(currentInput);
    if (!option) return null;
    const altEst = calculateEstimate(option.input);
    const altLoc = getLocalizedEstimate(altEst, currency);
    const savings = localized.startingTotal - altLoc.startingTotal;
    if (savings <= 0) return null;
    return { option, estimate: altEst, localized: altLoc, savings };
  }, [currentInput, localized, currency]);

  const phasedSplit = useMemo(
    () => (currentInput ? buildPhasedSplit(currentInput) : null),
    [currentInput]
  );

  const activeSignature = currentInput ? getConfigSignature(currentInput) : null;
  const isCurrentSaved = Boolean(
    activeSignature &&
      savedEstimates.some((s) => getConfigSignature(s.input) === activeSignature)
  );

  const matchedProject = estimate
    ? PROJECT_PREVIEWS[estimate.recommendedProjectSlug]
    : null;

  const persistSaved = (next: SavedEstimate[]) => {
    setSavedEstimates(next);
    try {
      if (next.length === 0) {
        localStorage.removeItem(SAVED_STORAGE_KEY);
      } else {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      }
    } catch {
      // Ignore storage write errors
    }
  };

  const applyInput = (input: EstimateInput, jumpToResult = false) => {
    setTypeId(input.typeId);
    setFeatures([...input.features]);
    setSizeId(input.sizeId);
    setContentId(input.contentId);
    setSpeedId(input.speedId);
    setRestoredDraft(false);
    if (jumpToResult) {
      setIsFinished(true);
      plannerTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleSaveCurrent = () => {
    if (!currentInput || !estimate || !activeSignature) return;
    if (isCurrentSaved) {
      persistSaved(
        savedEstimates.filter((s) => getConfigSignature(s.input) !== activeSignature)
      );
      return;
    }
    const cleanName = projectName.trim();
    const label = cleanName || `Option ${savedEstimates.length + 1}: ${estimate.type.shortLabel}`;
    const entry: SavedEstimate = {
      id: activeSignature,
      label,
      input: {
        ...currentInput,
        features: Array.from(new Set(currentInput.features)),
      },
    };
    const next = [...savedEstimates, entry].slice(-MAX_SAVED_ESTIMATES);
    persistSaved(next);
  };

  const handleCompareWithOption = (altInput: EstimateInput, altLabel: string) => {
    if (!currentInput || !estimate || !activeSignature) return;
    const altSig = getConfigSignature(altInput);
    const filtered = savedEstimates.filter((s) => {
      const sig = getConfigSignature(s.input);
      return sig !== activeSignature && sig !== altSig;
    });
    const next: SavedEstimate[] = [
      ...filtered.slice(-(MAX_SAVED_ESTIMATES - 2)),
      {
        id: activeSignature,
        label: projectName.trim() || `Full: ${estimate.type.shortLabel}`,
        input: { ...currentInput, features: Array.from(new Set(currentInput.features)) },
      },
      {
        id: altSig,
        label: altLabel.slice(0, 60),
        input: {
          ...altInput,
          features: Array.from(new Set(altInput.features)),
        },
      },
    ];
    persistSaved(next);
    requestAnimationFrame(() => {
      document
        .getElementById("saved-estimates")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleCompareWithLeaner = () => {
    if (!leaner) return;
    handleCompareWithOption(
      leaner.option.input,
      `Leaner: ${leaner.estimate.type.shortLabel}`
    );
  };

  const toggleFeature = (id: FeatureId) => {
    setFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFeatureDetails = (id: FeatureId) => {
    setExpandedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleReadiness = (id: string) => {
    setCheckedReadiness((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const canProceed = currentStep !== 0 || Boolean(typeId);

  const nextStep = () => {
    if (!canProceed) return;
    if (currentStep < STEP_META.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsFinished(true);
      plannerTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const jumpToStep = (step: number) => {
    setPlannerMode("scope");
    setCurrentStep(step);
    setIsFinished(false);
    plannerTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetPlanner = () => {
    setPlannerMode("scope");
    setTypeId("");
    setFeatures([]);
    setSizeId("small");
    setContentId("ready");
    setSpeedId("standard");
    setBuildMode("new");
    setExistingUrl("");
    setExpandedFeatures([]);
    setCurrentStep(0);
    setIsFinished(false);
    setProjectName("");
    setProjectNote("");
    setScheduleMode("start");
    setStartWindow("flexible");
    setTargetDate("");
    setCheckedReadiness([]);
    setRestoredDraft(false);
    setCopiedSummary(false);
    setCopiedLink(false);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage write errors
    }
  };

  const handleCopySummary = async () => {
    if (!localized) return;
    const ok = await copyTextToClipboard(localized.summaryText);
    if (ok) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  const handleCopyShareLink = async () => {
    if (!localized || typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/plan?${localized.shareParams.toString()}`;
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const activeMeta = STEP_META[currentStep];
  const activeTypeForPricing: ProjectTypeId = typeId || "website";
  const quoteRef = currentInput ? buildQuoteRef(currentInput) : "";
  const formattedToday = today
    ? today.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
  const excludedItems = estimate
    ? getExcludedScopeItems(estimate.type.id, currency)
    : [];
  const cleanExistingUrl =
    buildMode === "redesign" ? sanitizeWebsiteUrl(existingUrl) : "";

  return (
    <div ref={plannerTopRef} className="scroll-mt-24">
      {!isFinished ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Planning mode"
              className="inline-flex items-center p-1 rounded-xl bg-[#F1F5F9] border border-[#CBD5E1]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={plannerMode === "scope"}
                onClick={() => setPlannerMode("scope")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                  plannerMode === "scope"
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Build by Scope
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={plannerMode === "budget"}
                onClick={() => setPlannerMode("budget")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                  plannerMode === "budget"
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Start from Budget
              </button>
            </div>
            <p className="text-xs text-[#64748B]">
              {plannerMode === "budget"
                ? "Have a fixed cap? We'll assemble the strongest scope that fits."
                : "Prefer step-by-step? Pick features and watch the estimate update."}
            </p>
          </div>

          {plannerMode === "budget" ? (
            <div className="max-w-4xl bg-white border border-[#CBD5E1] rounded-2xl p-5 sm:p-8 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]">
              <ReverseBudgetPanel
                currency={currency}
                onApply={(inp, jump) => {
                  setPlannerMode("scope");
                  setCurrentStep(0);
                  applyInput(inp, jump);
                }}
              />
            </div>
          ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-[#CBD5E1] rounded-2xl p-5 sm:p-8 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]">
            <div key={activeMeta.id} className="space-y-8 animate-panel-in">
              {restoredDraft && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569]">
                  <span>Your saved draft was restored.</span>
                  <button
                    type="button"
                    onClick={resetPlanner}
                    className="font-semibold text-[#0F172A] hover:underline cursor-pointer"
                  >
                    Start Over
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-[#E2E8F0]">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A]">
                      Step 0{currentStep + 1} / 0{STEP_META.length}
                    </span>
                    <CurrencyToggle />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                    {activeMeta.title}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1 max-w-xl">
                    {activeMeta.subtitle}
                  </p>
                </div>

                <nav
                  className="flex items-center gap-2 overflow-x-auto pb-0.5 shrink-0"
                  aria-label="Planner steps"
                >
                  {STEP_META.map((s, idx) => {
                    const isReachable = idx <= currentStep || Boolean(typeId);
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
                        className={`group flex flex-col items-start gap-1 py-1.5 min-w-[58px] sm:min-w-[66px] text-left transition-opacity shrink-0 ${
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
                          className={`text-[11px] font-medium whitespace-nowrap ${
                            isCurrent
                              ? "text-[#0F172A] font-semibold"
                              : "text-[#475569]"
                          }`}
                        >
                          {idx + 1}. {s.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {currentStep === 0 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SORTED_PROJECT_TYPES.map((option) => {
                      const isSelected = typeId === option.id;
                      const Icon = TYPE_ICONS[option.id];
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setTypeId(option.id);
                            setRestoredDraft(false);
                          }}
                          className={`flex items-start gap-3.5 p-5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? "bg-[#0F172A] border-[#0F172A] text-white"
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
                            <Icon className="w-4 h-4" />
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
                              <span
                                className={`font-mono tabular-nums text-xs font-semibold whitespace-nowrap shrink-0 ${
                                  isSelected ? "text-[#E2E8F0]" : "text-[#0F172A]"
                                }`}
                              >
                                From {formatPrice(option.basePrice, currency)}
                              </span>
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                isSelected ? "text-white/85" : "text-[#475569]"
                              }`}
                            >
                              {option.description}
                            </p>
                            <p
                              className={`font-mono tabular-nums text-[11px] mt-2.5 ${
                                isSelected ? "text-[#CBD5E1]" : "text-[#64748B]"
                              }`}
                            >
                              Typical launch: {option.baseWeeks[0]}–{option.baseWeeks[1]} weeks
                            </p>
                          </div>
                          {isSelected && (
                            <Check className="w-4 h-4 text-white shrink-0 mt-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xs font-semibold text-[#0F172A]">
                          Starting point
                        </h3>
                        <p className="text-[11px] text-[#64748B]">
                          Let us know if we&apos;re launching fresh or redesigning an existing site.
                        </p>
                      </div>
                      <div
                        role="group"
                        aria-label="Project starting point"
                        className="inline-flex items-center p-0.5 rounded-lg bg-[#F1F5F9] border border-[#CBD5E1] self-start sm:self-auto"
                      >
                        <button
                          type="button"
                          aria-pressed={buildMode === "new"}
                          onClick={() => setBuildMode("new")}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] cursor-pointer ${
                            buildMode === "new"
                              ? "bg-[#0F172A] text-white"
                              : "text-[#475569] hover:text-[#0F172A]"
                          }`}
                        >
                          New project
                        </button>
                        <button
                          type="button"
                          aria-pressed={buildMode === "redesign"}
                          onClick={() => setBuildMode("redesign")}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] cursor-pointer ${
                            buildMode === "redesign"
                              ? "bg-[#0F172A] text-white"
                              : "text-[#475569] hover:text-[#0F172A]"
                          }`}
                        >
                          Redesign existing site
                        </button>
                      </div>
                    </div>

                    {buildMode === "redesign" && (
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-[#475569]">
                          Current website URL (optional — included in your brief so we can review it)
                        </span>
                        <input
                          type="text"
                          value={existingUrl}
                          onChange={(e) => setExistingUrl(e.target.value.slice(0, 120))}
                          placeholder="e.g. https://mybusiness.pk"
                          maxLength={120}
                          className="w-full sm:max-w-md px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#0F172A] focus:bg-white outline-none text-sm sm:text-xs text-[#0F172A] placeholder:text-[#94A3B8]"
                        />
                      </label>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0] space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-semibold text-[#0F172A]">
                        Quick-start presets
                      </h3>
                      <span className="text-[11px] text-[#64748B]">
                        Loads a realistic setup you can adjust anytime
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PLANNER_PRESETS.map((preset) => {
                        const presetEst = calculateEstimate(preset.input);
                        const presetLoc = getLocalizedEstimate(presetEst, currency);
                        const isMatch =
                          activeSignature === getConfigSignature(preset.input);
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => applyInput(preset.input, false)}
                            className={`px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                              isMatch
                                ? "bg-[#F1F5F9] border-[#0F172A]"
                                : "bg-white border-[#CBD5E1] hover:border-[#0F172A]"
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-[#0F172A] block truncate">
                                {preset.label}
                              </span>
                              <span className="text-[11px] text-[#64748B] block truncate">
                                {preset.summary}
                              </span>
                            </div>
                            <span className="font-mono tabular-nums text-[11px] font-semibold text-[#0F172A] whitespace-nowrap shrink-0">
                              {formatAmount(presetLoc.startingTotal, currency)}+
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {FEATURE_OPTIONS.map((feature) => {
                    const { amount, included } = getFeaturePrice(
                      feature,
                      activeTypeForPricing
                    );
                    const isSelected = included || features.includes(feature.id);
                    const isActivePaid = isSelected && !included;
                    const isExpanded = expandedFeatures.includes(feature.id);
                    const Icon = FEATURE_ICONS[feature.id];
                    return (
                      <div
                        key={feature.id}
                        className={`rounded-xl border flex flex-col transition-colors duration-150 ${
                          included
                            ? "bg-[#F1F5F9] border-[#CBD5E1] text-[#0F172A]"
                            : isActivePaid
                              ? "bg-[#0F172A] border-[#0F172A] text-white"
                              : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A] hover:bg-white"
                        }`}
                      >
                        <button
                          type="button"
                          disabled={included}
                          aria-pressed={isSelected}
                          onClick={() => !included && toggleFeature(feature.id)}
                          className={`flex-1 flex items-start gap-3.5 p-5 pb-3.5 text-left w-full ${
                            included ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <div
                            className={`p-2.5 rounded-lg shrink-0 ${
                              isActivePaid
                                ? "bg-white text-[#0F172A]"
                                : "bg-white border border-[#CBD5E1] text-[#0F172A]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline justify-between gap-2">
                              <h3
                                className={`font-display font-semibold text-base ${
                                  isActivePaid ? "text-white" : "text-[#0F172A]"
                                }`}
                              >
                                {feature.label}
                              </h3>
                              <span
                                className={`font-mono tabular-nums text-xs font-semibold whitespace-nowrap shrink-0 ${
                                  included
                                    ? "text-[#475569]"
                                    : isActivePaid
                                      ? "text-[#E2E8F0]"
                                      : "text-[#0F172A]"
                                }`}
                              >
                                {included ? "Included" : `+${formatPrice(amount, currency)}`}
                              </span>
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                isActivePaid ? "text-white/85" : "text-[#475569]"
                              }`}
                            >
                              {included && feature.includedNote
                                ? `${feature.includedNote}. ${feature.description}`
                                : feature.description}
                            </p>
                          </div>
                          {isSelected && (
                            <Check
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                included ? "text-[#475569]" : "text-white"
                              }`}
                            />
                          )}
                        </button>

                        <div
                          className={`px-5 pb-3.5 pt-2 border-t ${
                            isActivePaid ? "border-white/15" : "border-[#E2E8F0]"
                          }`}
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleFeatureDetails(feature.id)}
                            className={`w-full flex items-center justify-between gap-2 text-[11px] font-semibold cursor-pointer py-0.5 ${
                              isActivePaid
                                ? "text-[#E2E8F0] hover:text-white"
                                : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            <span>What&apos;s included</span>
                            {isExpanded ? (
                              <ChevronUp size={13} />
                            ) : (
                              <ChevronDown size={13} />
                            )}
                          </button>
                          {isExpanded && (
                            <ul
                              className={`mt-2 space-y-1.5 text-[11px] leading-relaxed ${
                                isActivePaid ? "text-white/85" : "text-[#334155]"
                              }`}
                            >
                              {feature.details.map((detail) => (
                                <li key={detail} className="flex items-start gap-1.5">
                                  <Check
                                    size={11}
                                    className={`mt-0.5 shrink-0 ${
                                      isActivePaid ? "text-[#CBD5E1]" : "text-[#0F172A]"
                                    }`}
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentStep === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SIZE_OPTIONS.map((size) => {
                    const isSelected = sizeId === size.id;
                    const price = size.priceByType[activeTypeForPricing];
                    return (
                      <button
                        key={size.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSizeId(size.id)}
                        className={`p-5 rounded-xl border text-left flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? "bg-[#0F172A] border-[#0F172A] text-white"
                            : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A] hover:bg-white"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono tabular-nums text-xs font-semibold ${
                                isSelected ? "text-[#E2E8F0]" : "text-[#475569]"
                              }`}
                            >
                              {size.rangeLabel}
                            </span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-white shrink-0" />
                            )}
                          </div>
                          <h3 className="font-display text-xl font-bold">
                            {size.label}
                          </h3>
                          <p
                            className={`text-xs leading-relaxed ${
                              isSelected ? "text-white/85" : "text-[#475569]"
                            }`}
                          >
                            {size.description}
                          </p>
                        </div>
                        <div
                          className={`pt-3 border-t font-mono tabular-nums text-xs font-semibold flex items-center justify-between gap-2 ${
                            isSelected
                              ? "border-white/15 text-white"
                              : "border-[#E2E8F0] text-[#0F172A]"
                          }`}
                        >
                          <span>
                            {price === 0 ? "Included" : `+${formatPrice(price, currency)}`}
                          </span>
                          <span
                            className={
                              isSelected ? "text-[#CBD5E1]" : "text-[#64748B]"
                            }
                          >
                            {size.extraWeeks === 0
                              ? "Base"
                              : `+${size.extraWeeks} wks`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-8">
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      01. Content &amp; Design Readiness
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {CONTENT_OPTIONS.map((opt) => {
                        const isSelected = contentId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setContentId(opt.id)}
                            className={`p-5 rounded-xl border text-left flex flex-col justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? "bg-[#0F172A] border-[#0F172A] text-white"
                                : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A] hover:bg-white"
                            }`}
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-display font-semibold text-base">
                                  {opt.label}
                                </span>
                                <span
                                  className={`font-mono tabular-nums text-xs font-semibold shrink-0 ${
                                    isSelected ? "text-[#E2E8F0]" : "text-[#0F172A]"
                                  }`}
                                >
                                  {opt.price === 0
                                    ? "Included"
                                    : `+${formatPrice(opt.price, currency)}`}
                                </span>
                              </div>
                              <p
                                className={`text-xs leading-relaxed ${
                                  isSelected ? "text-white/85" : "text-[#475569]"
                                }`}
                              >
                                {opt.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      02. Delivery Speed
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SPEED_OPTIONS.map((opt) => {
                        const isSelected = speedId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSpeedId(opt.id)}
                            className={`p-5 rounded-xl border text-left flex items-start justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? "bg-[#0F172A] border-[#0F172A] text-white"
                                : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A] hover:bg-white"
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-baseline gap-2.5 flex-wrap">
                                <span className="font-display font-semibold text-base">
                                  {opt.label}
                                </span>
                                <span
                                  className={`font-mono tabular-nums text-xs font-semibold ${
                                    isSelected ? "text-[#E2E8F0]" : "text-[#475569]"
                                  }`}
                                >
                                  {opt.id === "rush"
                                    ? `+25% (min ${formatPrice(30, currency)})`
                                    : "No extra fee"}
                                </span>
                              </div>
                              <p
                                className={`text-xs leading-relaxed ${
                                  isSelected ? "text-white/85" : "text-[#475569]"
                                }`}
                              >
                                {opt.description}
                              </p>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-white shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0F172A] disabled:opacity-0 disabled:pointer-events-none inline-flex items-center gap-1.5 min-h-[44px] cursor-pointer"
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
                    {currentStep === STEP_META.length - 1
                      ? "See Full Proposal"
                      : "Continue"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <aside
            aria-label="Live estimate summary"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]"
          >
            {estimate && localized ? (
              <>
                <div className="p-6 bg-[#1E293B] text-white space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                    <span className="font-medium">Live Estimate · {currency}</span>
                    <button
                      type="button"
                      onClick={resetPlanner}
                      className="text-[#CBD5E1] hover:text-white underline underline-offset-2 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                  <div className="font-mono tabular-nums text-2xl font-bold leading-tight">
                    {formatRangeAmounts(localized.min, localized.max, currency, true)}
                  </div>
                  <p className="text-xs text-[#CBD5E1] font-mono tabular-nums">
                    {estimate.timeline} · {estimate.size.rangeLabel}
                    {paidFeatureCount > 0
                      ? ` · +${paidFeatureCount} add-on${paidFeatureCount > 1 ? "s" : ""}`
                      : ""}
                  </p>
                </div>

                <div className="p-5 space-y-4">
                  <div className="divide-y divide-[#E2E8F0]">
                    {localized.lineItems.map((item) => {
                      const canRemove =
                        (item.kind === "feature" && !item.included && Boolean(item.featureId)) ||
                        item.kind === "speed" ||
                        item.kind === "size" ||
                        item.kind === "content";
                      return (
                        <div
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-[#334155] truncate">{item.label}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono tabular-nums font-semibold text-[#0F172A] whitespace-nowrap">
                              {item.included
                                ? "Included"
                                : formatAmount(item.amount, currency)}
                            </span>
                            {canRemove && (
                              <button
                                type="button"
                                aria-label={`Remove ${item.label}`}
                                onClick={() => {
                                  if (item.kind === "feature" && item.featureId) {
                                    toggleFeature(item.featureId);
                                  } else if (item.kind === "speed") {
                                    setSpeedId("standard");
                                  } else if (item.kind === "size") {
                                    setSizeId("small");
                                  } else if (item.kind === "content") {
                                    setContentId("ready");
                                  }
                                }}
                                className="p-0.5 text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
                              >
                                <X size={13} />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 border border-[#CBD5E1] rounded-lg divide-x divide-[#E2E8F0] bg-[#F8FAFC] text-center">
                    {localized.milestones.map((m) => (
                      <div key={m.label} className="py-2 px-1 min-w-0">
                        <span className="font-mono tabular-nums text-[11px] font-bold text-[#0F172A] block truncate">
                          {formatAmount(m.amount, currency)}
                        </span>
                        <span className="text-[10px] text-[#64748B] block truncate">
                          {m.percent}% {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {currency === "PKR" && (
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Approx. PKR at 1 USD = Rs. {USD_TO_PKR_RATE}, rounded to Rs. 500. Final quote is locked in your chosen currency.
                    </p>
                  )}

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsFinished(true);
                        plannerTopRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="w-full py-3 px-4 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[42px]"
                    >
                      <span>View Full Proposal</span>
                      <ArrowRight size={14} />
                    </button>
                    {savedEstimates.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById("saved-estimates")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" })
                        }
                        className="w-full py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
                      >
                        Compare saved ({savedEstimates.length})
                      </button>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-[#475569]">
                    Live Estimate · {currency}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Your quote builds as you pick
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Choose a project type or quick-start preset on the left to see live pricing, timeline, and your 40 / 30 / 30 milestone split.
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-[#E2E8F0] text-xs text-[#334155]">
                  {[
                    "No 100% upfront — pay in 3 milestones",
                    "Weekly private preview links during build",
                    "Save & compare up to 3 scopes side by side",
                    "100% ownership of domain & source code",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check size={14} className="text-[#0F172A] mt-0.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
          )}
        </div>
      ) : estimate && localized && currentInput ? (
        <div className="bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-10 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)] print:border-0 print:rounded-none print:p-0 print:shadow-none">
          <div className="space-y-8 py-1 animate-panel-in print:animate-none">
            <div className="hidden print:flex items-start justify-between gap-6 pb-5 border-b-2 border-[#0F172A] text-xs text-[#475569]">
              <div className="space-y-1">
                <span className="font-display font-bold text-xl text-[#0F172A] block">
                  {siteConfig.name}
                </span>
                <span className="block">{siteConfig.tagline}</span>
                {projectName.trim() && (
                  <span className="block font-semibold text-[#0F172A] pt-1">
                    Prepared for: {projectName.trim()}
                  </span>
                )}
                {buildMode === "redesign" && (
                  <span className="block text-[#475569]">
                    Redesign / Migration{cleanExistingUrl ? ` · ${cleanExistingUrl}` : ""}
                  </span>
                )}
              </div>
              <div className="text-right space-y-0.5 font-mono tabular-nums">
                <span className="block font-semibold text-[#0F172A]">
                  Ref: {quoteRef}
                </span>
                {formattedToday && <span className="block">Date: {formattedToday}</span>}
                <span className="block">{siteConfig.email}</span>
                <span className="block">{siteConfig.phone}</span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#475569]">
                  <span className="font-semibold text-[#0F172A]">
                    Indicative Proposal
                  </span>
                  {projectName.trim() && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Prepared for {projectName.trim()}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Ref {quoteRef}</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0F172A]">
                  {estimate.type.label} · {estimate.size.label}
                </h2>
                <p className="text-xs md:text-sm text-[#475569]">
                  {estimate.size.rangeLabel} · {estimate.content.label} ·{" "}
                  {estimate.speed.label}
                  {buildMode === "redesign" && (
                    <>
                      {" · "}
                      <span className="font-medium text-[#0F172A]">
                        Redesign / Migration
                      </span>
                      {cleanExistingUrl ? (
                        <span className="font-mono text-xs text-[#475569]">
                          {" "}({cleanExistingUrl})
                        </span>
                      ) : null}
                    </>
                  )}
                </p>
                {projectNote.trim() && (
                  <p className="text-xs text-[#334155] pt-1 max-w-2xl">
                    <span className="font-semibold text-[#0F172A]">Note:</span>{" "}
                    {projectNote.trim()}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 print:hidden">
                <CurrencyToggle />
                <button
                  type="button"
                  onClick={toggleSaveCurrent}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer min-h-[36px] whitespace-nowrap ${
                    isCurrentSaved
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"
                  }`}
                >
                  {isCurrentSaved ? (
                    <BookmarkCheck size={14} />
                  ) : (
                    <Bookmark size={14} />
                  )}
                  <span>{isCurrentSaved ? "Saved to Compare" : "Save to Compare"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpToStep(0)}
                  className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer min-h-[36px] px-1 whitespace-nowrap"
                >
                  Edit Choices
                </button>
                <button
                  type="button"
                  onClick={resetPlanner}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer min-h-[36px] px-1 whitespace-nowrap"
                >
                  <RotateCcw size={13} />
                  <span>Start Over</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] print:hidden">
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-[#475569]">
                  Project or business name (optional — appears on PDF &amp; share link)
                </span>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value.slice(0, 60))}
                  placeholder="e.g. Noor Bakery or Karachi Mart"
                  maxLength={60}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0F172A] outline-none text-sm sm:text-xs text-[#0F172A] placeholder:text-[#94A3B8]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-[#475569]">
                  Short goal or note (optional — sent with WhatsApp or inquiry)
                </span>
                <input
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value.slice(0, 180))}
                  placeholder="e.g. Launching winter collection with COD & Safepay"
                  maxLength={180}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0F172A] outline-none text-sm sm:text-xs text-[#0F172A] placeholder:text-[#94A3B8]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:break-inside-avoid">
              <div className="p-6 md:p-8 bg-[#1E293B] text-white rounded-xl border border-[#334155] print:bg-[#F8FAFC] print:text-[#0F172A] print:border-[#CBD5E1]">
                <span className="text-xs font-medium text-[#E2E8F0] block mb-2 print:text-[#475569]">
                  Estimated Project Budget
                </span>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl md:text-4xl font-semibold">
                  {formatRangeAmounts(localized.min, localized.max, currency)}
                </div>
                <p className="text-xs text-white/80 mt-2 leading-relaxed print:text-[#475569]">
                  Includes design, development, mobile QA, and live launch. Domain &amp; hosting stay in your name.
                  {currency === "PKR"
                    ? ` Approx. PKR (1 USD = Rs. ${USD_TO_PKR_RATE}, rounded); final quote locked in your chosen currency.`
                    : ""}
                </p>
              </div>

              <div className="p-6 md:p-8 bg-[#F8FAFC] rounded-xl border border-[#CBD5E1]">
                <span className="text-xs font-medium text-[#475569] block mb-2">
                  Estimated Launch Time
                </span>
                <div className="font-mono tabular-nums text-3xl md:text-4xl font-semibold text-[#0F172A]">
                  {estimate.timeline}
                </div>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  {scheduleMode === "deadline" &&
                  deadlineCheck &&
                  deadlineCheck.status !== "past" ? (
                    <>
                      Target live date{" "}
                      <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                        {deadlineCheck.targetLabel}
                      </span>
                      {" · "}
                      {deadlineCheck.status === "fits-standard"
                        ? `start by ${deadlineCheck.kickoffLabel} (fits Standard Pace).`
                        : deadlineCheck.status === "needs-rush"
                          ? speedId === "rush"
                            ? `start by ${deadlineCheck.kickoffLabel} on Priority Rush.`
                            : `switch to Priority Rush and start by ${deadlineCheck.kickoffLabel}.`
                          : `tight for ${deadlineCheck.daysUntilTarget} days — see roadmap note below.`}
                    </>
                  ) : launchWindow ? (
                    <>
                      Starting <span className="font-semibold text-[#0F172A]">{launchWindow.startLabel}</span> · target launch window{" "}
                      <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                        {launchWindow.rangeLabel}
                      </span>
                      .
                    </>
                  ) : (
                    "With weekly live preview links so you can test every milestone on your phone."
                  )}
                </p>
              </div>
            </div>

            <div className="border border-[#CBD5E1] rounded-xl overflow-hidden bg-white print:break-inside-avoid">
              <div className="px-5 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Calendar size={15} className="text-[#0F172A] shrink-0" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      Delivery Roadmap
                    </h3>
                    <p className="text-[11px] text-[#475569]">
                      3 clear stages · preview dates by start window or target launch date
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 print:hidden">
                  <div
                    role="group"
                    aria-label="Schedule calculation mode"
                    className="inline-flex items-center p-0.5 rounded-lg bg-[#E2E8F0]/70 border border-[#CBD5E1]"
                  >
                    <button
                      type="button"
                      aria-pressed={scheduleMode === "start"}
                      onClick={() => setScheduleMode("start")}
                      className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        scheduleMode === "start"
                          ? "bg-white text-[#0F172A] shadow-xs"
                          : "text-[#475569] hover:text-[#0F172A]"
                      }`}
                    >
                      Start window
                    </button>
                    <button
                      type="button"
                      aria-pressed={scheduleMode === "deadline"}
                      onClick={() => setScheduleMode("deadline")}
                      className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        scheduleMode === "deadline"
                          ? "bg-white text-[#0F172A] shadow-xs"
                          : "text-[#475569] hover:text-[#0F172A]"
                      }`}
                    >
                      Target date
                    </button>
                  </div>

                  {scheduleMode === "start" ? (
                    <div
                      role="group"
                      aria-label="Preferred start window"
                      className="inline-flex items-center p-0.5 rounded-lg bg-white border border-[#CBD5E1] overflow-x-auto max-w-full"
                    >
                      {START_WINDOW_OPTIONS.map((opt) => {
                        const active = startWindow === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setStartWindow(opt.id)}
                            className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? "bg-[#0F172A] text-white"
                                : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <label className="inline-flex items-center gap-2">
                      <span className="text-[11px] font-medium text-[#475569] whitespace-nowrap">
                        Need it live by
                      </span>
                      <input
                        type="date"
                        min={todayIso || undefined}
                        value={targetDate}
                        onChange={(e) => setTargetDate(e.target.value)}
                        aria-label="Target launch date"
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0F172A] outline-none text-xs font-mono tabular-nums text-[#0F172A] min-h-[34px]"
                      />
                    </label>
                  )}
                </div>
              </div>

              {scheduleMode === "deadline" && (
                <div
                  className={`px-5 py-3 bg-[#F1F5F9] border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#334155] ${
                    !deadlineCheck || deadlineCheck.status === "past"
                      ? "print:hidden"
                      : ""
                  }`}
                >
                  {!deadlineCheck ? (
                    <p className="text-[#475569]">
                      Pick your target go-live date above to work backward to the latest kickoff day.
                    </p>
                  ) : deadlineCheck.status === "fits-standard" ? (
                    <p className="flex items-start gap-2">
                      <Check size={14} className="text-[#0F172A] shrink-0 mt-0.5" />
                      <span>
                        Fits Standard Pace — start by{" "}
                        <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                          {deadlineCheck.kickoffLabel}
                        </span>{" "}
                        to launch by{" "}
                        <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                          {deadlineCheck.targetLabel}
                        </span>{" "}
                        (no rush fee).
                      </span>
                    </p>
                  ) : deadlineCheck.status === "needs-rush" ? (
                    <>
                      <p className="flex items-start gap-2">
                        <AlertCircle
                          size={14}
                          className="text-[#0F172A] shrink-0 mt-0.5"
                        />
                        <span>
                          {speedId === "rush" ? (
                            <>
                              Priority Rush is active ({deadlineCheck.rushTimeline}) — start by{" "}
                              <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                                {deadlineCheck.kickoffLabel}
                              </span>{" "}
                              to aim for{" "}
                              <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                                {deadlineCheck.targetLabel}
                              </span>
                              .
                            </>
                          ) : (
                            <>
                              Tight for Standard ({deadlineCheck.stdTimeline}). Switch to Priority Rush ({deadlineCheck.rushTimeline}) and start by{" "}
                              <span className="font-semibold text-[#0F172A] font-mono tabular-nums">
                                {deadlineCheck.kickoffLabel}
                              </span>
                              .
                            </>
                          )}
                        </span>
                      </p>
                      {speedId !== "rush" && (
                        <button
                          type="button"
                          onClick={() => setSpeedId("rush")}
                          className="px-3 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer print:hidden"
                        >
                          Switch to Rush (+{formatPrice(deadlineCheck.rushExtraUsd, currency)})
                        </button>
                      )}
                    </>
                  ) : deadlineCheck.status === "too-tight" ? (
                    <p className="flex items-start gap-2">
                      <AlertCircle
                        size={14}
                        className="text-[#0F172A] shrink-0 mt-0.5"
                      />
                      <span>
                        <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                          {deadlineCheck.daysUntilTarget}
                        </span>{" "}
                        {deadlineCheck.daysUntilTarget === 1 ? "day is" : "days is"} shorter than Rush ({deadlineCheck.rushTimeline}). Consider launching Phase 1 below first or picking a later date.
                      </span>
                    </p>
                  ) : (
                    <p className="flex items-start gap-2">
                      <AlertCircle
                        size={14}
                        className="text-[#0F172A] shrink-0 mt-0.5"
                      />
                      <span>Pick a future date to calculate your kickoff day.</span>
                    </p>
                  )}
                </div>
              )}

              <div className="px-5 pt-4 pb-1">
                <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                  <div className="col-span-1 h-2 rounded-sm bg-[#0F172A]" />
                  <div className="col-span-2 h-2 rounded-sm bg-[#334155]" />
                  <div className="col-span-1 h-2 rounded-sm bg-[#94A3B8]" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
                {estimate.phases.map((phase) => {
                  const dateSpan = effectiveStartDate
                    ? `${formatShortDate(
                        new Date(effectiveStartDate.getTime() + phase.startDays * 86400000)
                      )} – ${formatShortDate(
                        new Date(effectiveStartDate.getTime() + phase.endDays * 86400000)
                      )}`
                    : null;
                  return (
                    <div key={phase.step} className="p-5 space-y-2">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#0F172A]">
                          {phase.step}. {phase.label}
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-[#475569] whitespace-nowrap shrink-0">
                          {dateSpan || phase.window}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {phase.detail}
                      </p>
                      <p className="text-[11px] font-medium text-[#0F172A] pt-0.5">
                        {phase.milestoneNote}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="border border-[#CBD5E1] rounded-xl overflow-hidden print:break-inside-avoid">
                  <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      Itemized Breakdown
                    </h3>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => jumpToStep(1)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer print:hidden"
                      >
                        <Pencil size={11} />
                        <span>Add features</span>
                      </button>
                      <span className="font-mono text-[11px] text-[#475569]">
                        Starting {currency}
                      </span>
                    </div>
                  </div>
                  <div className="divide-y divide-[#E2E8F0]">
                    {localized.lineItems.map((item) => {
                      const canRemove =
                        (item.kind === "feature" && !item.included && Boolean(item.featureId)) ||
                        item.kind === "speed" ||
                        item.kind === "size" ||
                        item.kind === "content";
                      return (
                        <div
                          key={item.id}
                          className="px-5 py-3.5 flex items-start justify-between gap-4 text-sm"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#0F172A]">
                              {item.label}
                            </p>
                            {item.detail && (
                              <p className="text-xs text-[#64748B] mt-0.5">
                                {item.detail}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-3 shrink-0 pt-0.5">
                            {canRemove ? (
                              <button
                                type="button"
                                onClick={() => {
                                  if (item.kind === "feature" && item.featureId) {
                                    toggleFeature(item.featureId);
                                  } else if (item.kind === "speed") {
                                    setSpeedId("standard");
                                  } else if (item.kind === "size") {
                                    setSizeId("small");
                                  } else if (item.kind === "content") {
                                    setContentId("ready");
                                  }
                                }}
                                className="text-[11px] font-medium text-[#64748B] hover:text-[#0F172A] underline underline-offset-2 cursor-pointer print:hidden"
                              >
                                Remove
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => jumpToStep(KIND_TO_STEP[item.kind])}
                                className="text-[11px] font-medium text-[#64748B] hover:text-[#0F172A] underline underline-offset-2 cursor-pointer print:hidden"
                              >
                                Edit
                              </button>
                            )}
                            <span className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                              {item.included
                                ? "Included"
                                : formatAmount(item.amount, currency)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="px-5 py-4 bg-[#F8FAFC] border-t border-[#CBD5E1] flex items-center justify-between gap-4">
                    <span className="font-display font-bold text-sm text-[#0F172A]">
                      Estimated Starting Total
                    </span>
                    <span className="font-mono tabular-nums text-base font-bold text-[#0F172A] whitespace-nowrap">
                      {formatAmount(localized.startingTotal, currency)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      Payment Schedule (40 / 30 / 30)
                    </h3>
                    <span className="text-xs text-[#64748B]">
                      Based on starting estimate of{" "}
                      {formatAmount(localized.startingTotal, currency)}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 border border-[#CBD5E1] rounded-xl divide-x divide-[#E2E8F0] overflow-hidden bg-white">
                    {localized.milestones.map((m) => (
                      <div key={m.label} className="p-3 sm:p-4 space-y-1 min-w-0">
                        <span className="font-mono tabular-nums text-[10px] sm:text-[11px] font-semibold text-[#475569] block truncate">
                          {m.percent}% · {m.label}
                        </span>
                        <span className="font-mono tabular-nums text-sm sm:text-lg md:text-xl font-bold text-[#0F172A] block leading-tight">
                          {formatAmount(m.amount, currency)}
                        </span>
                        <span className="text-[11px] text-[#64748B] block leading-snug">
                          {m.when}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Pay in Pakistan via {siteConfig.localPaymentMethods.join(" · ")}, or internationally via{" "}
                    {siteConfig.internationalPaymentMethods.join(" / ")}.
                  </p>
                </div>

                {leaner && (
                  <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-semibold text-[#0F172A]">
                        Want to start leaner? · Save{" "}
                        <span className="font-mono tabular-nums">
                          {formatAmount(leaner.savings, currency)}
                        </span>
                      </p>
                      <p className="text-xs font-medium text-[#334155]">
                        {leaner.option.label} — {leaner.option.reason}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => applyInput(leaner.option.input, true)}
                        className="px-3 py-2 rounded-lg bg-white border border-[#0F172A] hover:bg-[#0F172A] hover:text-white text-[#0F172A] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Switch to this
                      </button>
                      <button
                        type="button"
                        onClick={handleCompareWithLeaner}
                        className="px-3 py-2 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Compare both
                      </button>
                    </div>
                  </div>
                )}

                {phasedSplit && (
                  <PhasedSplitCard
                    split={phasedSplit}
                    fullStartingTotal={localized.startingTotal}
                    currency={currency}
                    onStartPhase1={(inp) => applyInput(inp, true)}
                    onCompareBoth={(inp) =>
                      handleCompareWithOption(inp, "Phase 1: Launch Now")
                    }
                  />
                )}
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] space-y-4 print:break-inside-avoid">
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-2.5">
                    {estimate.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs md:text-sm text-[#334155] leading-relaxed"
                      >
                        <Check
                          size={15}
                          className="text-[#0F172A] mt-0.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#E2E8F0] space-y-3 print:break-inside-avoid">
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">
                    Outside Scope (Stays in Your Name)
                  </h3>
                  <ul className="space-y-2 text-xs text-[#475569] leading-relaxed">
                    {excludedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#94A3B8] select-none" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <RunningCostEstimator currency={currency} />
                </div>

                <ReadinessChecklist
                  items={readinessItems}
                  checkedIds={checkedReadiness}
                  onToggle={toggleReadiness}
                />

                {matchedProject && (
                  <div className="space-y-2.5 print:hidden">
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      Similar Shipped Build
                    </h3>
                    <Link
                      href={`/portfolio/${matchedProject.slug}`}
                      className="group block rounded-xl border border-[#CBD5E1] hover:border-[#0F172A] overflow-hidden bg-white transition-all hover:-translate-y-0.5"
                    >
                      <div className="aspect-[16/9] bg-[#F1F5F9] border-b border-[#E2E8F0] overflow-hidden">
                        <img
                          src={matchedProject.image}
                          alt={matchedProject.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-[#475569]">
                            {matchedProject.category}
                          </p>
                          <p className="font-display font-bold text-sm text-[#0F172A] truncate">
                            {matchedProject.title}
                          </p>
                          <p className="text-xs font-medium text-[#334155] mt-0.5 truncate">
                            {matchedProject.metric}
                          </p>
                        </div>
                        <ArrowRight
                          size={16}
                          className="text-[#0F172A] group-hover:translate-x-1 transition-transform shrink-0"
                        />
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E2E8F0] print:hidden">
              <Link
                href={`/contact?source=planner&type=${encodeURIComponent(
                  estimate.type.id
                )}&scope=${encodeURIComponent(localized.summaryText)}`}
                className="group px-6 py-3.5 bg-[#0F172A] hover:bg-[#334155] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[46px]"
              >
                <span>Send Estimate &amp; Book a Chat</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
              <a
                href={getWhatsAppHref(
                  `Hi Daurix Solutions, here is my project estimate from your planner:\n\n${localized.summaryText}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#F8FAFC] hover:bg-[#0F172A] text-[#0F172A] hover:text-white text-xs sm:text-sm font-semibold rounded-lg border border-[#0F172A] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[46px]"
              >
                <MessageCircle size={15} />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-4 py-3 bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-semibold rounded-lg border border-[#CBD5E1] hover:border-[#0F172A] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[46px] cursor-pointer"
              >
                {copiedLink ? <Check size={14} /> : <Link2 size={14} />}
                <span>{copiedLink ? "Link Copied!" : "Copy Share Link"}</span>
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className="px-4 py-3 bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-semibold rounded-lg border border-[#CBD5E1] hover:border-[#0F172A] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[46px] cursor-pointer"
              >
                {copiedSummary ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedSummary ? "Copied!" : "Copy Summary"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-3 bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-semibold rounded-lg border border-[#CBD5E1] hover:border-[#0F172A] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[46px] cursor-pointer"
              >
                <Printer size={14} />
                <span>Print / Save PDF</span>
              </button>
            </div>

            <div className="hidden print:flex items-center justify-between pt-4 border-t border-[#CBD5E1] text-[10px] text-[#64748B]">
              <span>
                Indicative estimate only · valid for 14 days · final scope locked in writing before kickoff.
              </span>
              <span>{siteConfig.baseUrl.replace(/^https?:\/\//, "")}</span>
            </div>
          </div>
        </div>
      ) : null}

      <SavedEstimatesCompare
        items={savedEstimates}
        currency={currency}
        activeSignature={activeSignature}
        onLoad={(item) => {
          setPlannerMode("scope");
          applyInput(item.input, true);
        }}
        onRemove={(id) => persistSaved(savedEstimates.filter((s) => s.id !== id))}
        onClear={() => persistSaved([])}
      />

      {!isFinished && plannerMode === "scope" && estimate && localized && (
        <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#CBD5E1] px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-10px_28px_-14px_rgba(15,23,42,0.2)] print:hidden">
          <div className="min-w-0">
            <span className="font-mono tabular-nums text-sm font-bold text-[#0F172A] block truncate">
              {formatRangeAmounts(localized.min, localized.max, currency, true)}
            </span>
            <span className="text-[11px] text-[#475569] block truncate">
              {estimate.timeline} · {estimate.size.rangeLabel}
              {paidFeatureCount > 0
                ? ` · +${paidFeatureCount} add-on${paidFeatureCount > 1 ? "s" : ""}`
                : ""}
            </span>
          </div>
          <button
            type="button"
            onClick={nextStep}
            className="px-4 py-2.5 bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>
              {currentStep === STEP_META.length - 1
                ? "See Proposal"
                : "Continue"}
            </span>
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
