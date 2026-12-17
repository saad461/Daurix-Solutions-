"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Send,
  X,
  ArrowRight,
  Cpu,
  RotateCcw,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Search,
  Copy,
  Maximize2,
  Minimize2,
  Undo2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  processQuery,
  buildGuidedRecommendation,
  getQuickSuggestions,
  type AdvisorContext,
  type AdvisorComparison,
  type AdvisorEstimateCard,
  type AdvisorReply,
  type GuidedInput,
} from "@/lib/advisor/engine";
import {
  detectInputLanguage,
  formatSuggestionLabel,
  getAdvisorUiCopy,
  getPageAwareGreeting,
  type AdvisorLang,
} from "@/lib/advisor/roman-urdu";
import { getTopicGroups, type ProjectPreview } from "@/lib/advisor/knowledge";
import {
  FEATURE_OPTIONS,
  PROJECT_TYPES,
  SIZE_OPTIONS,
  SPEED_OPTIONS,
  calculateEstimate,
  getFeaturePrice,
  getLocalizedEstimate,
  type FeatureId,
  type ProjectTypeId,
  type SizeId,
  type SpeedId,
} from "@/lib/pricing";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import {
  formatPrice,
  formatRangeAmounts,
  localizeUsdText,
  type CurrencyCode,
} from "@/lib/currency";
import { copyTextToClipboard } from "@/lib/clipboard";
import { getWhatsAppHref } from "@/lib/site-config";

const STORAGE_KEY = "daurix_advisor_chat_v2";
const SYNC_EVENT = "daurix-advisor-sync";

let instanceSeq = 0;
let fallbackIdSeq = 0;

function createMessageId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  fallbackIdSeq += 1;
  return `${prefix}-${Date.now()}-${fallbackIdSeq}-${Math.random().toString(36).slice(2, 8)}`;
}

const SORTED_PROJECT_TYPES = [...PROJECT_TYPES].sort(
  (a, b) => a.basePrice - b.basePrice
);

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  title?: string;
  bullets?: string[];
  suggestions?: string[];
  projectCards?: ProjectPreview[];
  estimateCard?: AdvisorEstimateCard;
  comparison?: AdvisorComparison;
  showPricingCard?: boolean;
  showMilestoneCard?: boolean;
  plannerUrl?: string;
  plannerType?: ProjectTypeId;
  showContactCTA?: boolean;
  isFallback?: boolean;
  didYouMean?: string;
  directQuestion?: string;
  contextPatch?: Partial<AdvisorContext>;
  currency?: CurrencyCode;
  lang?: AdvisorLang;
  sourceQuery?: string;
  sourceContext?: AdvisorContext;
  sourceGuide?: GuidedInput;
}

const INITIAL_MESSAGE: Message = {
  id: "initial",
  role: "assistant",
  text: "Hi — I'm the Daurix Project Advisor. Ask in English or Roman Urdu about pricing, timelines, payments, compare options, or describe your project (for example: \"bakery website, budget $100\").",
  suggestions: [
    "What are your prices?",
    "What's in the $60 pack?",
    "Starter website vs online store",
    "Show me your past work",
  ],
};

type AdvisorTab = "chat" | "guide" | "topics";

function normalizeMessages(raw: unknown): Message[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const seen = new Set<string>();
  const cleaned: Message[] = [];
  for (const item of raw) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof (item as Message).role !== "string" ||
      typeof (item as Message).text !== "string"
    ) {
      continue;
    }
    const msg = item as Message;
    const id =
      typeof msg.id === "string" && msg.id && !seen.has(msg.id)
        ? msg.id
        : createMessageId(msg.role);
    seen.add(id);
    cleaned.push(id === msg.id ? msg : { ...msg, id });
  }
  return cleaned.length > 0 ? cleaned : null;
}

function deriveContext(
  messages: Message[],
  clearedAtIndex: number
): AdvisorContext {
  const ctx: AdvisorContext = {};
  for (let i = Math.max(0, clearedAtIndex); i < messages.length; i += 1) {
    const msg = messages[i];
    if (msg.contextPatch) {
      Object.assign(ctx, msg.contextPatch);
    }
    if (
      msg.id.startsWith("assistant-followup-undo") &&
      !msg.id.startsWith("assistant-followup-undo-empty")
    ) {
      delete ctx.previousScope;
    }
  }
  return ctx;
}

function syncUrlCurrency(url: string | undefined, currency: CurrencyCode): string | undefined {
  if (!url) return undefined;
  const [path, queryString = ""] = url.split("?");
  const params = new URLSearchParams(queryString);
  if (currency === "PKR") {
    params.set("currency", "PKR");
  } else {
    params.delete("currency");
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

function buildContextPlanUrl(
  ctx: AdvisorContext,
  currency: CurrencyCode,
  viewResult = false
): string {
  const params = new URLSearchParams();
  if (ctx.lastType) params.set("type", ctx.lastType);
  if (ctx.lastFeatures && ctx.lastFeatures.length > 0) {
    params.set("features", Array.from(new Set(ctx.lastFeatures)).join(","));
  }
  if (ctx.lastSize && ctx.lastSize !== "small") params.set("size", ctx.lastSize);
  if (ctx.lastContent && ctx.lastContent !== "ready") {
    params.set("content", ctx.lastContent);
  }
  if (ctx.lastSpeed && ctx.lastSpeed !== "standard") {
    params.set("speed", ctx.lastSpeed);
  }
  if (currency === "PKR") params.set("currency", "PKR");
  if (viewResult && ctx.lastType) params.set("view", "result");
  const qs = params.toString();
  return qs ? `/plan?${qs}` : "/plan";
}

function formatEstimateCardText(card: AdvisorEstimateCard): string {
  return [
    `${card.typeLabel} · ${card.sizeLabel}`,
    `Estimated Budget: ${card.rangeLabel} (${card.timeline})`,
    ...card.lineItems.map((i) => `- ${i.label}: ${i.amountLabel}`),
    `Milestones: ${card.milestones.map((m) => `${m.label} ${m.amountLabel}`).join(" / ")}`,
  ].join("\n");
}

function buildChatSummary(
  messages: Message[],
  context: AdvisorContext,
  currency: CurrencyCode
): {
  scope: string;
  type?: ProjectTypeId;
} {
  const lines: string[] = [];

  if (context.lastType) {
    const est = calculateEstimate({
      typeId: context.lastType,
      features: context.lastFeatures || [],
      sizeId: context.lastSize || "small",
      contentId: context.lastContent || "ready",
      speedId: context.lastSpeed || "standard",
    });
    const loc = getLocalizedEstimate(est, currency);
    const extras = est.selectedFeatures.map((f) => f.shortLabel).join(", ");
    lines.push(
      `Active scope: ${est.type.label} · ${est.size.label} (${est.size.rangeLabel})${extras ? ` · ${extras}` : ""}${est.speed.id === "rush" ? " · Priority Rush" : ""}`
    );
    lines.push(
      `Estimate: ${formatRangeAmounts(loc.min, loc.max, currency, true)} (${est.timeline})`
    );
  } else {
    const lastAssistant = [...messages]
      .reverse()
      .find((m) => m.role === "assistant" && m.id !== "initial" && !m.isFallback);
    if (lastAssistant?.title) {
      lines.push(`Topic discussed: ${localizeUsdText(lastAssistant.title, currency)}`);
    }
  }

  const userQuestions = messages
    .filter((m) => m.role === "user")
    .map((m) => m.text.trim())
    .slice(-4);
  if (userQuestions.length > 0) {
    lines.push(`Questions asked: ${userQuestions.join(" | ")}`);
  }

  const lastAssistantType = [...messages]
    .reverse()
    .find((m) => m.role === "assistant" && m.plannerType)?.plannerType;

  return {
    scope: lines.join("\n").slice(0, 700),
    type: context.lastType || lastAssistantType,
  };
}

function makeContactHref(scope: string, type?: ProjectTypeId): string {
  const params = new URLSearchParams({ source: "advisor" });
  if (type) params.set("type", type);
  if (scope) params.set("scope", scope);
  return `/contact?${params.toString()}`;
}

export const Advisor = ({
  mode = "inline",
  isOpen,
  onClose,
}: {
  mode?: "inline" | "floating";
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  const pathname = usePathname();
  const { currency } = useCurrency();
  const [lang, setLang] = useState<AdvisorLang>("en");
  const [isExpanded, setIsExpanded] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const [activeTab, setActiveTab] = useState<AdvisorTab>("chat");
  const [input, setInput] = useState("");
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [contextClearedAt, setContextClearedAt] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [topicSearch, setTopicSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // 3-step guided mode state (multi-select features + size & speed)
  const [guideStep, setGuideStep] = useState<0 | 1 | 2>(0);
  const [guideGoal, setGuideGoal] = useState<ProjectTypeId | null>(null);
  const [guideFeatures, setGuideFeatures] = useState<FeatureId[]>([]);
  const [guideSize, setGuideSize] = useState<SizeId>("small");
  const [guideSpeed, setGuideSpeed] = useState<SpeedId>("standard");

  const instanceIdRef = useRef(0);
  const requestTokenRef = useRef(0);
  const messagesRef = useRef<Message[]>([INITIAL_MESSAGE]);
  const langRef = useRef<AdvisorLang>("en");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const topicGroups = useMemo(() => getTopicGroups(), []);

  const expanded =
    mode === "floating" && isOpen !== undefined ? isOpen : isExpanded;

  const ui = useMemo(() => getAdvisorUiCopy(lang), [lang]);
  const pageGreeting = useMemo(
    () => getPageAwareGreeting(pathname, currency, "en"),
    [pathname, currency]
  );

  const advisorContext = useMemo(
    () => deriveContext(messages, contextClearedAt),
    [messages, contextClearedAt]
  );

  // Restore saved chat from sessionStorage & sync across instances
  useEffect(() => {
    const myId = ++instanceSeq;
    instanceIdRef.current = myId;

    const loadSaved = (resetIfEmpty: boolean) => {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) {
          if (resetIfEmpty) {
            messagesRef.current = [INITIAL_MESSAGE];
            langRef.current = "en";
            setMessages([INITIAL_MESSAGE]);
            setLang("en");
            setContextClearedAt(0);
          }
          return;
        }
        const normalized = normalizeMessages(JSON.parse(raw));
        if (normalized) {
          const lastAssistantWithLang = [...normalized]
            .reverse()
            .find(
              (m) => m.role === "assistant" && (m.lang === "ur" || m.lang === "en")
            );
          const restoredLang: AdvisorLang = lastAssistantWithLang?.lang ?? "en";
          messagesRef.current = normalized;
          langRef.current = restoredLang;
          setMessages(normalized);
          setLang(restoredLang);
        }
      } catch {
        // Ignore storage read errors
      }
    };

    const handleSync = (event: Event) => {
      const detail = (event as CustomEvent<{ source?: number }>).detail;
      if (detail?.source === myId) return;
      loadSaved(true);
    };

    const rafId = requestAnimationFrame(() => {
      loadSaved(false);
    });
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener(SYNC_EVENT, handleSync);
    };
  }, []);

  // Auto-focus chat input on desktop when panel opens (avoid forcing mobile keyboard)
  useEffect(() => {
    if (!expanded || activeTab !== "chat" || mode !== "floating") return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 640px)").matches) return;
    const rafId = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(rafId);
  }, [expanded, activeTab, mode]);

  const broadcastSync = () => {
    window.dispatchEvent(
      new CustomEvent(SYNC_EVENT, { detail: { source: instanceIdRef.current } })
    );
  };

  const appendMessage = (message: Message) => {
    const base = messagesRef.current;
    if (base.some((m) => m.id === message.id)) return;
    const next = [...base, message].slice(-24);
    messagesRef.current = next;
    setMessages(next);
    if (base.length >= 24 && contextClearedAt > 0) {
      setContextClearedAt((prev) => Math.max(0, prev - 1));
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      broadcastSync();
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    if (activeTab === "chat" && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAnalyzing, activeTab, expanded]);

  const replyToMessage = (
    reply: AdvisorReply,
    meta?: {
      sourceQuery?: string;
      sourceContext?: AdvisorContext;
      sourceGuide?: GuidedInput;
      langOverride?: AdvisorLang;
    }
  ): Message => ({
    id: createMessageId(`assistant-${reply.id}`),
    role: "assistant",
    title: reply.title,
    text: reply.response,
    bullets: reply.bullets,
    suggestions: reply.suggestions,
    projectCards: reply.projectCards,
    estimateCard: reply.estimateCard,
    comparison: reply.comparison,
    showPricingCard: reply.showPricingCard,
    showMilestoneCard: reply.showMilestoneCard,
    plannerUrl: reply.plannerUrl,
    plannerType: reply.plannerType,
    showContactCTA: reply.showContactCTA,
    isFallback: reply.isFallback,
    didYouMean: reply.didYouMean,
    directQuestion: reply.directQuestion,
    contextPatch: reply.contextPatch,
    currency: reply.currency ?? currency,
    lang: reply.lang ?? meta?.langOverride ?? langRef.current,
    sourceQuery: meta?.sourceQuery,
    sourceContext: meta?.sourceContext,
    sourceGuide: meta?.sourceGuide,
  });

  const handleSend = async (
    displayText: string,
    queryOverride?: string,
    options?: { preserveLang?: boolean }
  ) => {
    const trimmed = displayText.trim();
    const queryText = (queryOverride ?? displayText).trim();
    if (!trimmed || !queryText || isAnalyzing) return;

    const detectedLang: AdvisorLang = options?.preserveLang
      ? langRef.current
      : detectInputLanguage(trimmed, langRef.current);
    if (detectedLang !== langRef.current) {
      langRef.current = detectedLang;
      setLang(detectedLang);
    }

    const currentCtx = deriveContext(messagesRef.current, contextClearedAt);
    const token = ++requestTokenRef.current;
    setActiveTab("chat");
    setHighlightIdx(-1);
    appendMessage({
      id: createMessageId("user"),
      role: "user",
      text: trimmed,
    });
    setInput("");
    setIsAnalyzing(true);

    await new Promise((resolve) => setTimeout(resolve, 180));
    if (requestTokenRef.current !== token) return;

    const result = processQuery(queryText, currency, currentCtx, detectedLang);
    appendMessage(
      replyToMessage(result, {
        sourceQuery: queryText,
        sourceContext: currentCtx,
        langOverride: detectedLang,
      })
    );
    setIsAnalyzing(false);
  };

  const handleGuideComplete = async () => {
    if (isAnalyzing) return;

    const goal = guideGoal || "website";
    const selectedFeatures = Array.from(new Set(guideFeatures));
    const goalObj = PROJECT_TYPES.find((g) => g.id === goal);
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === guideSize);
    const featLabel =
      selectedFeatures.length === 0
        ? "essentials only"
        : selectedFeatures
            .map(
              (id) =>
                FEATURE_OPTIONS.find((f) => f.id === id)?.shortLabel.toLowerCase() ||
                id
            )
            .join(", ");
    const speedLabel = guideSpeed === "rush" ? "priority rush" : "standard pace";
    const guideInput: GuidedInput = {
      goal,
      features: selectedFeatures,
      sizeId: guideSize,
      speed: guideSpeed,
    };

    const token = ++requestTokenRef.current;
    setActiveTab("chat");
    setGuideStep(0);
    setGuideGoal(null);
    setGuideFeatures([]);
    setGuideSize("small");
    setGuideSpeed("standard");

    appendMessage({
      id: createMessageId("user"),
      role: "user",
      text: `Help me pick: ${goalObj?.shortLabel || goal}, ${sizeObj?.label.toLowerCase() || guideSize}, ${featLabel}, ${speedLabel}.`,
    });
    setIsAnalyzing(true);

    await new Promise((resolve) => setTimeout(resolve, 160));
    if (requestTokenRef.current !== token) return;

    const activeLang = langRef.current;
    const rec = buildGuidedRecommendation(guideInput, currency, activeLang);
    appendMessage(
      replyToMessage(rec, { sourceGuide: guideInput, langOverride: activeLang })
    );
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    requestTokenRef.current += 1;
    messagesRef.current = [INITIAL_MESSAGE];
    langRef.current = "en";
    setMessages([INITIAL_MESSAGE]);
    setLang("en");
    setContextClearedAt(0);
    setInput("");
    setHighlightIdx(-1);
    setTopicSearch("");
    setIsAnalyzing(false);
    setGuideStep(0);
    setGuideGoal(null);
    setGuideFeatures([]);
    setGuideSize("small");
    setGuideSpeed("standard");
    setActiveTab("chat");
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      broadcastSync();
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyEstimate = async (id: string, card: AdvisorEstimateCard) => {
    const ok = await copyTextToClipboard(formatEstimateCardText(card));
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const closePanel = () => {
    setIsExpanded(false);
    onClose?.();
  };

  const quickSuggestions = useMemo(() => {
    if (activeTab !== "chat" || isAnalyzing) return [];
    return getQuickSuggestions(input, currency);
  }, [input, currency, activeTab, isAnalyzing]);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (highlightIdx >= 0 && quickSuggestions[highlightIdx]) {
      const picked = quickSuggestions[highlightIdx];
      handleSend(picked.label, picked.rawLabel, { preserveLang: true });
      return;
    }
    handleSend(input);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (quickSuggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((prev) => (prev + 1) % quickSuggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((prev) =>
        prev <= 0 ? quickSuggestions.length - 1 : prev - 1
      );
    } else if (e.key === "Escape" && highlightIdx >= 0) {
      e.preventDefault();
      setHighlightIdx(-1);
    }
  };

  const toggleGuideFeature = (id: FeatureId) => {
    setGuideFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const guidePreview = useMemo(() => {
    if (!guideGoal) return null;
    const est = calculateEstimate({
      typeId: guideGoal,
      features: guideFeatures,
      sizeId: guideSize,
      contentId: "ready",
      speedId: guideSpeed,
    });
    const loc = getLocalizedEstimate(est, currency);
    return {
      range: formatRangeAmounts(loc.min, loc.max, currency, true),
      timeline: est.timeline,
      url: buildContextPlanUrl(
        {
          lastType: guideGoal,
          lastFeatures: guideFeatures,
          lastSize: guideSize,
          lastSpeed: guideSpeed,
        },
        currency,
        false
      ),
    };
  }, [guideGoal, guideFeatures, guideSize, guideSpeed, currency]);

  const filteredTopicGroups = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    if (!q) return topicGroups;
    return topicGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.title.toLowerCase().includes(q) ||
            group.category.toLowerCase().includes(q) ||
            item.keywords.some((kw) => kw.toLowerCase().includes(q))
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [topicGroups, topicSearch]);

  const totalTopicCount = useMemo(
    () => topicGroups.reduce((sum, g) => sum + g.items.length, 0),
    [topicGroups]
  );

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const chatSummary = useMemo(
    () => buildChatSummary(messages, advisorContext, currency),
    [messages, advisorContext, currency]
  );

  const handleCopyChatSummary = async () => {
    if (!chatSummary.scope) return;
    const ok = await copyTextToClipboard(chatSummary.scope);
    if (ok) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    }
  };

  const activeScopeLabel = useMemo(() => {
    if (!advisorContext.lastType) return null;
    const typeObj = PROJECT_TYPES.find((t) => t.id === advisorContext.lastType);
    if (!typeObj) return null;
    const parts = [typeObj.shortLabel];
    const paidExtras = (advisorContext.lastFeatures || [])
      .map((id) => FEATURE_OPTIONS.find((f) => f.id === id))
      .filter((f): f is NonNullable<typeof f> => Boolean(f));
    if (paidExtras.length > 0) {
      parts.push(paidExtras.map((f) => f.shortLabel).slice(0, 2).join(", "));
      if (paidExtras.length > 2) parts[parts.length - 1] += ` +${paidExtras.length - 2}`;
    }
    if (advisorContext.lastSpeed === "rush") parts.push("Rush");
    return parts.join(" · ");
  }, [advisorContext]);

  if (!expanded && mode === "inline") {
    return (
      <div className="p-6 md:p-8 rounded-2xl bg-[#1E293B] text-white border border-[#334155] space-y-4 shadow-[0_20px_44px_-20px_rgba(30,41,59,0.4)]">
        <div className="flex items-center gap-3">
          <Cpu className="text-[#E2E8F0]" size={20} />
          <h3 className="font-display text-lg font-bold">
            {ui.inlineTitle}
          </h3>
        </div>
        <p className="text-white/85 text-sm leading-relaxed">
          {ui.inlineBody}
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setActiveTab("chat");
              setIsExpanded(true);
            }}
            className="px-4 py-2.5 text-xs font-semibold bg-white text-[#1E293B] hover:bg-[#F8FAFC] rounded-lg transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
          >
            {userMessageCount > 0 ? ui.inlineResume : ui.inlineAsk}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("guide");
              setGuideStep(0);
              setIsExpanded(true);
            }}
            className="px-4 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
          >
            {ui.tabGuide}
          </button>
        </div>
      </div>
    );
  }

  if (mode === "floating" && !expanded) return null;

  return (
    <div
      className={cn(
        "bg-white text-[#0F172A] border border-[#CBD5E1] overflow-hidden flex flex-col shadow-[0_24px_56px_-16px_rgba(15,23,42,0.22)] transition-[width,height] duration-200",
        mode === "floating"
          ? isWide
            ? "w-[calc(100vw-1.5rem)] sm:w-[500px] h-[640px] max-h-[82vh] rounded-2xl"
            : "w-[calc(100vw-1.5rem)] sm:w-[400px] h-[540px] max-h-[76vh] rounded-2xl"
          : "h-[640px] rounded-2xl"
      )}
    >
      <div className="px-4 py-3 border-b border-[#334155] bg-[#1E293B] text-white flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-sm text-white truncate">
            Project Advisor
          </h3>
          <p className="text-[11px] text-[#CBD5E1] truncate">
            {ui.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <CurrencyToggle variant="dark" size="sm" />
          {mode === "floating" && (
            <button
              type="button"
              onClick={() => setIsWide((prev) => !prev)}
              aria-label={isWide ? "Compact advisor window" : "Expand advisor window"}
              title={isWide ? "Compact view" : "Expand view"}
              className="hidden sm:inline-flex text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg cursor-pointer min-w-[34px] min-h-[34px] items-center justify-center"
            >
              {isWide ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
          {(messages.length > 1 || activeScopeLabel) && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="Reset chat"
              className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg cursor-pointer min-w-[34px] min-h-[34px] inline-flex items-center justify-center"
            >
              <RotateCcw size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close Project Advisor"
            className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg cursor-pointer min-w-[34px] min-h-[34px] inline-flex items-center justify-center"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <div
        className="px-3 py-2 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center gap-1 shrink-0"
        role="tablist"
        aria-label="Advisor modes"
      >
        {(
          [
            { id: "chat", label: ui.tabChat },
            { id: "guide", label: ui.tabGuide },
            { id: "topics", label: `${ui.tabTopics} (${totalTopicCount})` },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[32px] tabular-nums",
                active
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "chat" && (
        <>
          {activeScopeLabel && (
            <div className="px-3.5 py-1.5 border-b border-[#E2E8F0] bg-white flex items-center justify-between gap-2 text-[11px] shrink-0">
              <div className="min-w-0 truncate text-[#475569]">
                <span className="font-semibold text-[#0F172A]">{ui.scopeLabel}</span>{" "}
                {activeScopeLabel}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {advisorContext.previousScope && (
                  <button
                    type="button"
                    onClick={() => handleSend("Undo", "undo", { preserveLang: true })}
                    aria-label="Undo last scope change"
                    className="inline-flex items-center gap-0.5 text-[#475569] hover:text-[#0F172A] font-medium cursor-pointer whitespace-nowrap"
                  >
                    <Undo2 size={11} />
                    <span>{ui.undoLabel}</span>
                  </button>
                )}
                <Link
                  href={buildContextPlanUrl(advisorContext, currency, true)}
                  onClick={closePanel}
                  className="font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
                >
                  {ui.openProposal}
                </Link>
                <button
                  type="button"
                  onClick={() => setContextClearedAt(messages.length)}
                  aria-label={ui.clearScopeAria}
                  title={ui.clearScopeAria}
                  className="text-[#64748B] hover:text-[#0F172A] p-0.5 cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          )}

          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-5 scroll-smooth bg-[#F8FAFC]"
          >
            {messages.map((m) => {
              // Live-localize currency when switching USD <-> PKR while preserving each reply's language
              const msgLang: AdvisorLang = m.id === "initial" ? "en" : (m.lang ?? "en");
              let liveReply: AdvisorReply | null = null;
              const needsRecompute =
                m.role === "assistant" &&
                m.id !== "initial" &&
                Boolean(m.currency && m.currency !== currency);
              if (needsRecompute) {
                if (m.sourceGuide) {
                  liveReply = buildGuidedRecommendation(m.sourceGuide, currency, msgLang);
                } else if (m.sourceQuery) {
                  liveReply = processQuery(
                    m.sourceQuery,
                    currency,
                    m.sourceContext,
                    msgLang
                  );
                }
              }

              const resolvedText =
                m.id === "initial"
                  ? pageGreeting.text
                  : liveReply
                    ? liveReply.response
                    : m.role === "assistant"
                      ? localizeUsdText(m.text, currency)
                      : m.text;
              const resolvedTitle = liveReply
                ? liveReply.title
                : m.title && m.role === "assistant"
                  ? localizeUsdText(m.title, currency)
                  : m.title;
              const resolvedBullets = liveReply
                ? liveReply.bullets
                : m.bullets?.map((b) =>
                    m.role === "assistant" ? localizeUsdText(b, currency) : b
                  );
              const resolvedDidYouMean = liveReply ? liveReply.didYouMean : m.didYouMean;
              const resolvedEstimate = liveReply ? liveReply.estimateCard : m.estimateCard;
              const resolvedComparison = liveReply ? liveReply.comparison : m.comparison;
              const resolvedSuggestions =
                m.id === "initial"
                  ? pageGreeting.suggestions
                  : liveReply
                    ? liveReply.suggestions
                    : m.suggestions;
              const resolvedCards = liveReply ? liveReply.projectCards : m.projectCards;
              const resolvedPlannerUrl = liveReply
                ? liveReply.plannerUrl
                : syncUrlCurrency(m.plannerUrl, currency);
              const resolvedPlannerType = liveReply
                ? liveReply.plannerType
                : m.plannerType;

              const contactHref = m.directQuestion
                ? makeContactHref(`Question: ${m.directQuestion}`, resolvedPlannerType)
                : makeContactHref(
                    chatSummary.scope,
                    resolvedPlannerType || chatSummary.type
                  );
              const whatsappHref = getWhatsAppHref(
                m.directQuestion
                  ? `Hi Daurix Solutions, I have a quick question: ${m.directQuestion}`
                  : chatSummary.scope
                    ? `Hi Daurix Solutions, from your Project Advisor:\n${chatSummary.scope}`
                    : "Hi Daurix Solutions, I'd like to discuss a project."
              );

              return (
                <div key={m.id} className="space-y-2.5">
                  <div
                    className={cn(
                      "flex flex-col gap-1",
                      m.role === "user"
                        ? "ml-auto items-end max-w-[88%]"
                        : "items-start max-w-[97%]"
                    )}
                  >
                    {resolvedTitle && (
                      <span className="text-[11px] font-semibold text-[#0F172A]">
                        {resolvedTitle}
                      </span>
                    )}
                    <div
                      className={cn(
                        "p-3.5 rounded-xl text-[13px] leading-relaxed space-y-2.5 w-full",
                        m.role === "user"
                          ? "bg-[#0F172A] text-white"
                          : "bg-white text-[#0F172A] border border-[#CBD5E1]"
                      )}
                    >
                      {resolvedDidYouMean && m.role === "assistant" && (
                        <p className="text-[11px] text-[#475569] leading-snug">
                          {m.isFallback
                            ? msgLang === "ur"
                              ? "Kya aap yeh poochna chahte the? "
                              : "Did you mean: "
                            : `${ui.didYouMeanPrefix} `}
                          {m.isFallback ? (
                            <button
                              type="button"
                              onClick={() =>
                                handleSend(resolvedDidYouMean, resolvedDidYouMean, {
                                  preserveLang: true,
                                })
                              }
                              className="font-semibold text-[#0F172A] underline underline-offset-2 cursor-pointer"
                            >
                              {resolvedDidYouMean}
                            </button>
                          ) : (
                            <span className="font-medium text-[#0F172A] font-mono text-[10px]">
                              {resolvedDidYouMean}
                            </span>
                          )}
                        </p>
                      )}
                      <p className="whitespace-pre-wrap">{resolvedText}</p>

                      {resolvedBullets && resolvedBullets.length > 0 && (
                        <ul className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                          {resolvedBullets.map((b, bIdx) => (
                            <li
                              key={`${m.id}-b-${bIdx}`}
                              className="flex items-start gap-2 text-xs text-[#334155] leading-relaxed"
                            >
                              <Check
                                size={13}
                                className="text-[#0F172A] mt-0.5 shrink-0"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {resolvedEstimate && (
                        <div className="border border-[#CBD5E1] rounded-lg bg-[#F8FAFC] overflow-hidden mt-1">
                          <div className="px-3 py-2.5 bg-[#1E293B] text-white flex items-baseline justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-xs font-semibold block truncate">
                                {resolvedEstimate.typeLabel}
                              </span>
                              <span className="text-[10px] text-[#CBD5E1] block truncate">
                                {resolvedEstimate.sizeLabel} · {resolvedEstimate.timeline}
                              </span>
                            </div>
                            <span className="font-mono tabular-nums text-xs font-bold whitespace-nowrap shrink-0">
                              {resolvedEstimate.rangeLabel}
                            </span>
                          </div>
                          <div className="divide-y divide-[#E2E8F0] px-3 py-1">
                            {resolvedEstimate.lineItems.map((item) => (
                              <div
                                key={item.label}
                                className="py-1.5 flex items-center justify-between gap-2 text-[11px]"
                              >
                                <span className="text-[#334155] truncate">
                                  {item.label}
                                </span>
                                <span className="font-mono tabular-nums font-semibold text-[#0F172A] whitespace-nowrap shrink-0">
                                  {item.amountLabel}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-3 border-t border-[#CBD5E1] divide-x divide-[#E2E8F0] bg-white text-center">
                            {resolvedEstimate.milestones.map((ms) => (
                              <div key={ms.label} className="py-1.5 px-1 min-w-0">
                                <span className="font-mono tabular-nums text-[10px] font-bold text-[#0F172A] block truncate">
                                  {ms.amountLabel}
                                </span>
                                <span className="text-[10px] text-[#64748B] block truncate">
                                  {ms.label}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="px-2.5 py-2 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-2 text-[11px]">
                            <div className="flex items-center gap-3">
                              <Link
                                href={
                                  syncUrlCurrency(
                                    resolvedEstimate.proposalUrl,
                                    resolvedEstimate.currency
                                  ) || "/plan"
                                }
                                onClick={closePanel}
                                className="font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
                              >
                                {ui.viewProposal}
                              </Link>
                              <Link
                                href={
                                  syncUrlCurrency(
                                    resolvedEstimate.customizeUrl,
                                    resolvedEstimate.currency
                                  ) || "/plan"
                                }
                                onClick={closePanel}
                                className="font-medium text-[#475569] hover:text-[#0F172A] hover:underline whitespace-nowrap"
                              >
                                {ui.customize}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopyEstimate(m.id, resolvedEstimate)}
                              className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer whitespace-nowrap"
                            >
                              {copiedId === m.id ? (
                                <Check size={12} />
                              ) : (
                                <Copy size={12} />
                              )}
                              <span>{copiedId === m.id ? ui.copied : ui.copy}</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {resolvedComparison && (
                        <div className="space-y-2 mt-1">
                          <div className="border border-[#CBD5E1] rounded-lg overflow-hidden bg-[#F8FAFC]">
                            <div className="grid grid-cols-12 border-b border-[#CBD5E1] bg-[#1E293B] text-white text-[10px] font-semibold">
                              <div className="col-span-4 px-2 py-2">{ui.compareHeader}</div>
                              <div className="col-span-4 px-2 py-2 border-l border-[#334155]">
                                {resolvedComparison.leftTitle}
                              </div>
                              <div className="col-span-4 px-2 py-2 border-l border-[#334155]">
                                {resolvedComparison.rightTitle}
                              </div>
                            </div>
                            <div className="divide-y divide-[#E2E8F0] text-[11px]">
                              {resolvedComparison.rows.map((row) => (
                                <div key={row.label} className="grid grid-cols-12 bg-white">
                                  <div className="col-span-4 px-2 py-1.5 font-semibold text-[#0F172A]">
                                    {row.label}
                                  </div>
                                  <div className="col-span-4 px-2 py-1.5 text-[#475569] border-l border-[#E2E8F0] tabular-nums">
                                    {localizeUsdText(row.left, currency)}
                                  </div>
                                  <div className="col-span-4 px-2 py-1.5 text-[#0F172A] font-medium border-l border-[#E2E8F0] tabular-nums">
                                    {localizeUsdText(row.right, currency)}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] text-[#334155] leading-relaxed">
                            <span className="font-semibold text-[#0F172A]">{ui.bottomLine}</span>{" "}
                            {localizeUsdText(resolvedComparison.verdict, currency)}
                          </p>
                        </div>
                      )}

                      {m.showPricingCard && (
                        <div className="border border-[#CBD5E1] rounded-lg divide-y divide-[#E2E8F0] overflow-hidden mt-1">
                          {SORTED_PROJECT_TYPES.map((pkg) => (
                            <Link
                              key={pkg.id}
                              href={`/plan?type=${pkg.id}${currency === "PKR" ? "&currency=PKR" : ""}`}
                              onClick={closePanel}
                              className="flex items-center justify-between gap-2 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors text-xs"
                            >
                              <div className="min-w-0">
                                <span className="font-semibold text-[#0F172A] block truncate">
                                  {pkg.shortLabel}
                                </span>
                                <span className="text-[11px] text-[#475569]">
                                  {pkg.baseWeeks[0]}–{pkg.baseWeeks[1]} weeks
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0 font-mono tabular-nums font-semibold text-[#0F172A]">
                                <span>From {formatPrice(pkg.basePrice, currency)}</span>
                                <ChevronRight size={13} className="text-[#475569]" />
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}

                      {m.showMilestoneCard && (
                        <div className="grid grid-cols-3 border border-[#CBD5E1] rounded-lg divide-x divide-[#E2E8F0] bg-[#F8FAFC] overflow-hidden text-center">
                          {[
                            { pct: "40%", label: "Kickoff" },
                            { pct: "30%", label: "Preview" },
                            { pct: "30%", label: "Launch" },
                          ].map((step) => (
                            <div key={step.label} className="py-2 px-1">
                              <span className="font-mono tabular-nums text-xs font-bold text-[#0F172A] block">
                                {step.pct}
                              </span>
                              <span className="text-[10px] text-[#475569]">
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {m.role === "assistant" &&
                    resolvedCards &&
                    resolvedCards.length > 0 && (
                      <div className="space-y-2 max-w-[97%]">
                        {resolvedCards.map((card) => (
                          <Link
                            key={card.slug}
                            href={`/portfolio/${card.slug}`}
                            onClick={closePanel}
                            className="group flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0F172A] transition-colors"
                          >
                            <img
                              src={card.image}
                              alt={card.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-16 h-11 rounded-md object-cover object-top border border-[#E2E8F0] shrink-0 bg-[#F1F5F9]"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-[#0F172A] truncate">
                                {card.title}
                              </p>
                              <p className="text-[11px] text-[#475569] truncate">
                                {card.metric}
                              </p>
                            </div>
                            <ChevronRight
                              size={14}
                              className="text-[#475569] group-hover:text-[#0F172A] group-hover:translate-x-0.5 transition-all shrink-0"
                            />
                          </Link>
                        ))}
                      </div>
                    )}

                  {m.role === "assistant" && (
                    <div className="space-y-2">
                      {(m.showContactCTA || (resolvedPlannerUrl && !resolvedEstimate)) && (
                        <div className="flex flex-wrap items-center gap-2">
                          {m.showContactCTA && (
                            <>
                              <Link
                                href={contactHref}
                                onClick={closePanel}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                <span>
                                  {m.isFallback
                                    ? ui.sendQuestion
                                    : userMessageCount > 0
                                      ? ui.sendToContact
                                      : ui.startProject}
                                </span>
                                <ArrowRight size={12} />
                              </Link>
                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#0F172A] text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                <MessageCircle size={12} />
                                <span>WhatsApp</span>
                              </a>
                            </>
                          )}
                          {resolvedPlannerUrl && !resolvedEstimate && (
                            <Link
                              href={resolvedPlannerUrl}
                              onClick={closePanel}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              <span>{ui.openPlanner}</span>
                            </Link>
                          )}
                        </div>
                      )}

                      {resolvedSuggestions && resolvedSuggestions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {resolvedSuggestions.map((s) => {
                            const label = formatSuggestionLabel(s, currency, msgLang);
                            return (
                              <button
                                key={s}
                                type="button"
                                onClick={() => handleSend(label, s, { preserveLang: true })}
                                className="text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-white border border-[#CBD5E1] hover:border-[#0F172A] hover:bg-[#F1F5F9] transition-colors text-[#0F172A] cursor-pointer text-left"
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {isAnalyzing && (
              <div className="text-xs text-[#475569] font-medium">
                {ui.checking}
              </div>
            )}
          </div>

          <form
            onSubmit={onFormSubmit}
            className="relative p-3 border-t border-[#CBD5E1] bg-white space-y-2 shrink-0"
          >
            {quickSuggestions.length > 0 && (
              <div
                role="listbox"
                aria-label="Matching questions"
                className="absolute bottom-full left-3 right-3 mb-1.5 rounded-xl bg-white border border-[#CBD5E1] shadow-[0_14px_30px_-14px_rgba(15,23,42,0.22)] divide-y divide-[#E2E8F0] overflow-hidden z-10"
              >
                {quickSuggestions.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === highlightIdx}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSend(item.label, item.rawLabel, { preserveLang: true });
                    }}
                    className={cn(
                      "w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer",
                      idx === highlightIdx
                        ? "bg-[#F1F5F9] text-[#0F172A] font-semibold"
                        : "text-[#0F172A] hover:bg-[#F8FAFC]"
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="text-[10px] text-[#64748B] shrink-0 whitespace-nowrap">
                      {item.category}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="relative">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setHighlightIdx(-1);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={
                  activeScopeLabel
                    ? ui.placeholderFollowUp
                    : ui.placeholderDefault
                }
                aria-label="Ask a project question"
                disabled={isAnalyzing}
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg pl-3.5 pr-11 py-2.5 focus:border-[#0F172A] focus:bg-white outline-none text-base sm:text-xs text-[#0F172A] placeholder:text-[#64748B]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isAnalyzing}
                aria-label="Send question"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#0F172A] hover:bg-[#334155] text-white rounded-md flex items-center justify-center disabled:opacity-35 transition-colors cursor-pointer"
              >
                <Send size={13} />
              </button>
            </div>
            {userMessageCount >= 1 && (
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#475569] px-0.5">
                <div className="flex items-center gap-3 min-w-0">
                  <a
                    href={getWhatsAppHref(
                      chatSummary.scope
                        ? `Hi Daurix Solutions, from your Project Advisor:\n${chatSummary.scope}`
                        : "Hi Daurix Solutions, I'd like to discuss a project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
                  >
                    <MessageCircle size={12} />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyChatSummary}
                    className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer whitespace-nowrap"
                  >
                    {copiedSummary ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedSummary ? ui.copied : ui.copyBrief}</span>
                  </button>
                </div>
                {mode === "floating" && (
                  <Link
                    href={makeContactHref(chatSummary.scope, chatSummary.type)}
                    onClick={closePanel}
                    className="font-semibold text-[#0F172A] hover:underline whitespace-nowrap shrink-0"
                  >
                    {ui.contactForm}
                  </Link>
                )}
              </div>
            )}
          </form>
        </>
      )}

      {activeTab === "guide" && (
        <div className="flex-1 overflow-y-auto p-4 bg-[#F8FAFC] flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono tabular-nums text-[11px] font-semibold text-[#475569]">
                  Step {guideStep + 1} of 3
                </p>
                {guidePreview && (
                  <p className="font-mono tabular-nums text-[11px] font-semibold text-[#0F172A]">
                    {guidePreview.range} · {guidePreview.timeline}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "h-1 rounded-sm transition-colors",
                      idx <= guideStep ? "bg-[#0F172A]" : "bg-[#CBD5E1]"
                    )}
                  />
                ))}
              </div>
              <h4 className="font-display text-base font-bold text-[#0F172A] pt-1">
                {ui.guideStepTitles[guideStep]}
              </h4>
            </div>

            {guideStep === 0 && (
              <div className="space-y-2">
                {SORTED_PROJECT_TYPES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setGuideGoal(opt.id);
                      setGuideFeatures((prev) =>
                        prev.filter(
                          (id) =>
                            !FEATURE_OPTIONS.find((f) => f.id === id)?.includedIn?.includes(
                              opt.id
                            )
                        )
                      );
                      setGuideStep(1);
                    }}
                    className={cn(
                      "w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer",
                      guideGoal === opt.id
                        ? "bg-[#0F172A] border-[#0F172A] text-white"
                        : "bg-white border-[#CBD5E1] hover:border-[#0F172A]"
                    )}
                  >
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "text-xs font-semibold block",
                          guideGoal === opt.id ? "text-white" : "text-[#0F172A]"
                        )}
                      >
                        {opt.label}
                      </span>
                      <span
                        className={cn(
                          "text-[11px] block mt-0.5 truncate",
                          guideGoal === opt.id ? "text-white/75" : "text-[#475569]"
                        )}
                      >
                        {opt.baseWeeks[0]}–{opt.baseWeeks[1]} weeks
                      </span>
                    </div>
                    <span
                      className={cn(
                        "font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0",
                        guideGoal === opt.id ? "text-[#E2E8F0]" : "text-[#0F172A]"
                      )}
                    >
                      From {formatPrice(opt.basePrice, currency)}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {guideStep === 1 && (
              <div className="space-y-3">
                <p className="text-[11px] text-[#475569]">
                  {ui.guideStepSub}
                </p>
                <div className="space-y-2">
                  {FEATURE_OPTIONS.map((opt) => {
                    const activeGoal = guideGoal || "website";
                    const { amount, included } = getFeaturePrice(opt, activeGoal);
                    const selected = included || guideFeatures.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={included}
                        aria-pressed={selected}
                        onClick={() => !included && toggleGuideFeature(opt.id)}
                        className={cn(
                          "w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors",
                          included
                            ? "bg-[#F1F5F9] border-[#CBD5E1] cursor-default"
                            : selected
                              ? "bg-[#0F172A] border-[#0F172A] text-white cursor-pointer"
                              : "bg-white border-[#CBD5E1] hover:border-[#0F172A] cursor-pointer"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={cn(
                              "w-4 h-4 rounded border flex items-center justify-center shrink-0",
                              included
                                ? "border-[#94A3B8] bg-white text-[#475569]"
                                : selected
                                  ? "border-white bg-white text-[#0F172A]"
                                  : "border-[#94A3B8]"
                            )}
                          >
                            {selected && <Check size={11} />}
                          </span>
                          <span
                            className={cn(
                              "text-xs font-semibold truncate",
                              selected && !included ? "text-white" : "text-[#0F172A]"
                            )}
                          >
                            {opt.label}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "font-mono tabular-nums text-[10px] font-semibold whitespace-nowrap shrink-0",
                            included
                              ? "text-[#475569]"
                              : selected
                                ? "text-[#E2E8F0]"
                                : "text-[#0F172A]"
                          )}
                        >
                          {included ? "Included" : `+${formatPrice(amount, currency)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setGuideStep(2)}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[40px]"
                >
                  {guideFeatures.length > 0
                    ? ui.guideContinue(guideFeatures.length)
                    : ui.guideSkip}
                </button>
              </div>
            )}

            {guideStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-[#0F172A]">
                    {ui.guideSizeLabel}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {SIZE_OPTIONS.map((sz) => {
                      const active = guideSize === sz.id;
                      const price = sz.priceByType[guideGoal || "website"];
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGuideSize(sz.id)}
                          className={cn(
                            "p-2.5 rounded-xl border text-left transition-colors cursor-pointer",
                            active
                              ? "bg-[#0F172A] border-[#0F172A] text-white"
                              : "bg-white border-[#CBD5E1] hover:border-[#0F172A]"
                          )}
                        >
                          <span className="text-xs font-semibold block">
                            {sz.label}
                          </span>
                          <span
                            className={cn(
                              "text-[10px] block mt-0.5",
                              active ? "text-white/75" : "text-[#475569]"
                            )}
                          >
                            {sz.rangeLabel}
                          </span>
                          <span
                            className={cn(
                              "font-mono tabular-nums text-[10px] font-semibold block mt-1",
                              active ? "text-[#E2E8F0]" : "text-[#0F172A]"
                            )}
                          >
                            {price === 0 ? "Base" : `+${formatPrice(price, currency)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-[#0F172A]">
                    {ui.guideSpeedLabel}
                  </p>
                  <div className="space-y-2">
                    {SPEED_OPTIONS.map((opt) => {
                      const active = guideSpeed === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGuideSpeed(opt.id)}
                          className={cn(
                            "w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer",
                            active
                              ? "bg-[#0F172A] border-[#0F172A] text-white"
                              : "bg-white border-[#CBD5E1] hover:border-[#0F172A]"
                          )}
                        >
                          <span className="text-xs font-semibold">
                            {opt.label}
                          </span>
                          <span
                            className={cn(
                              "font-mono tabular-nums text-[10px] font-semibold whitespace-nowrap",
                              active ? "text-[#E2E8F0]" : "text-[#475569]"
                            )}
                          >
                            {opt.id === "rush"
                              ? `+25% (min ${formatPrice(30, currency)})`
                              : "Best value"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGuideComplete}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[42px]"
                >
                  {ui.guideSubmit}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
            {guideStep > 0 ? (
              <button
                type="button"
                onClick={() => setGuideStep((prev) => (prev - 1) as 0 | 1)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer py-1.5"
              >
                <ChevronLeft size={14} />
                <span>{ui.back}</span>
              </button>
            ) : (
              <span className="text-[11px] text-[#475569]">
                {ui.guideFooterNote}
              </span>
            )}
            <Link
              href={guidePreview ? guidePreview.url : `/plan${currency === "PKR" ? "?currency=PKR" : ""}`}
              onClick={closePanel}
              className="text-xs font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
            >
              {ui.fullPlanner}
            </Link>
          </div>
        </div>
      )}

      {activeTab === "topics" && (
        <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
          <div className="p-3 border-b border-[#E2E8F0] bg-white shrink-0">
            <div className="relative">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
              />
              <input
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                placeholder={ui.topicSearchPlaceholder}
                aria-label="Search Advisor topics"
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg pl-8 pr-8 py-2 text-base sm:text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F172A] focus:bg-white outline-none"
              />
              {topicSearch && (
                <button
                  type="button"
                  onClick={() => setTopicSearch("")}
                  aria-label="Clear topic search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {filteredTopicGroups.length === 0 ? (
              <div className="p-6 rounded-xl bg-white border border-[#CBD5E1] text-center space-y-3">
                <p className="text-xs text-[#475569]">
                  {ui.noTopicMatch(topicSearch.trim())}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const q = topicSearch.trim();
                    setTopicSearch("");
                    handleSend(q);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold cursor-pointer"
                >
                  {ui.askInChat}
                </button>
              </div>
            ) : (
              filteredTopicGroups.map((group) => (
                <div key={group.category} className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
                    <h4 className="font-semibold">{group.category}</h4>
                    <span className="tabular-nums">{group.items.length}</span>
                  </div>
                  <div className="border border-[#CBD5E1] rounded-xl bg-white divide-y divide-[#E2E8F0] overflow-hidden">
                    {group.items.map((item) => {
                      const label = localizeUsdText(item.label, currency);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSend(label, item.label, { preserveLang: true })}
                          className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        >
                          <span>{label}</span>
                          <ChevronRight size={13} className="text-[#64748B] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
