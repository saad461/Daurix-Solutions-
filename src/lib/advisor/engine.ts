import Fuse from "fuse.js";
import {
  KNOWLEDGE_BASE,
  PROJECT_PREVIEWS,
  type KnowledgeEntry,
  type ProjectPreview,
} from "./knowledge";
import {
  CONTENT_OPTIONS,
  FEATURE_OPTIONS,
  PROJECT_TYPES,
  SIZE_OPTIONS,
  calculateEstimate,
  getLocalizedEstimate,
  type ContentId,
  type EstimateInput,
  type FeatureId,
  type ProjectTypeId,
  type SizeId,
  type SpeedId,
} from "@/lib/pricing";
import {
  buildDisplayMilestones,
  convertPkrToUsd,
  formatAmount,
  formatPrice,
  formatRangeAmounts,
  localizeUsdText,
  type CurrencyCode,
} from "@/lib/currency";

import {
  detectInputLanguage,
  localizeReplyToRomanUrdu,
  type AdvisorLang,
} from "./roman-urdu";

export { detectInputLanguage };
export type { AdvisorLang };

export interface AdvisorScopeSnapshot {
  typeId: ProjectTypeId;
  features: FeatureId[];
  sizeId: SizeId;
  contentId: ContentId;
  speedId: SpeedId;
  industryLabel?: string;
  industrySlug?: string;
}

export interface AdvisorContext {
  lastType?: ProjectTypeId;
  lastFeatures?: FeatureId[];
  lastSize?: SizeId;
  lastContent?: ContentId;
  lastSpeed?: SpeedId;
  lastIndustryLabel?: string;
  lastIndustrySlug?: string;
  lastTopicId?: string;
  previousScope?: AdvisorScopeSnapshot;
}

export interface AdvisorEstimateCard {
  typeId: ProjectTypeId;
  typeLabel: string;
  sizeLabel: string;
  rangeLabel: string;
  startingLabel: string;
  timeline: string;
  currency: CurrencyCode;
  milestones: Array<{ label: string; amountLabel: string }>;
  lineItems: Array<{ label: string; amountLabel: string; included?: boolean }>;
  customizeUrl: string;
  proposalUrl: string;
}

export interface AdvisorComparison {
  leftTitle: string;
  rightTitle: string;
  rows: Array<{ label: string; left: string; right: string }>;
  verdict: string;
}

export interface AdvisorReply {
  id: string;
  title: string;
  response: string;
  bullets?: string[];
  suggestions: string[];
  projectCards?: ProjectPreview[];
  estimateCard?: AdvisorEstimateCard;
  comparison?: AdvisorComparison;
  showPricingCard?: boolean;
  showMilestoneCard?: boolean;
  plannerUrl?: string;
  plannerType?: ProjectTypeId;
  showContactCTA?: boolean;
  isFallback?: boolean;
  isClarifying?: boolean;
  didYouMean?: string;
  directQuestion?: string;
  contextPatch?: Partial<AdvisorContext>;
  currency?: CurrencyCode;
  lang?: AdvisorLang;
}

const fuse = new Fuse(KNOWLEDGE_BASE, {
  keys: [
    { name: "keywords", weight: 0.5 },
    { name: "phrases", weight: 0.3 },
    { name: "title", weight: 0.2 },
  ],
  threshold: 0.36,
  ignoreLocation: true,
  includeScore: true,
  shouldSort: true,
  minMatchCharLength: 3,
});

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "am",
  "be",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "with",
  "about",
  "do",
  "does",
  "did",
  "can",
  "could",
  "will",
  "would",
  "should",
  "you",
  "your",
  "we",
  "our",
  "i",
  "my",
  "me",
  "it",
  "its",
  "this",
  "that",
  "and",
  "or",
  "if",
  "so",
  "but",
  "from",
  "by",
  "as",
  "what",
  "how",
  "tell",
  "want",
  "need",
  "looking",
  "please",
  "pls",
  "get",
  "have",
  "has",
  "like",
  "make",
  "build",
  "create",
  "just",
  "some",
  "any",
  "really",
  "very",
  "also",
  "more",
  "info",
  "details",
  "mera",
  "meri",
  "mere",
  "mujhe",
  "mjhe",
  "hain",
  "hai",
  "ho",
  "ko",
  "ka",
  "ki",
  "ke",
  "se",
  "mein",
  "main",
  "kya",
  "kia",
  "ek",
  "aik",
  "aap",
  "ap",
  "ham",
  "hum",
  "ye",
  "yeh",
  "wo",
  "woh",
  "bhi",
  "toh",
  "sirf",
  "bas",
  "aur",
  "ya",
  "kar",
  "karna",
  "karni",
  "krna",
]);

const SYNONYMS: Record<string, string> = {
  ecom: "ecommerce",
  ecomerce: "ecommerce",
  "e-commerce": "ecommerce",
  webshop: "store",
  dukan: "store",
  dukaan: "store",
  woocommerce: "wordpress",
  wp: "wordpress",
  websyte: "website",
  webiste: "website",
  webside: "website",
  wbsite: "website",
  blg: "blog",
  stor: "store",
  custm: "custom",
  hafton: "weeks",
  mahana: "monthly",
  hatao: "remove",
  hatado: "remove",
  hata: "remove",
  pasand: "like",
  wapis: "back",
  pricng: "pricing",
  prise: "price",
  prizing: "pricing",
  kitne: "price",
  kitna: "price",
  kitni: "price",
  qeemat: "price",
  keemat: "price",
  kimat: "price",
  paisa: "price",
  paise: "price",
  paisy: "price",
  costs: "cost",
  costing: "cost",
  kharcha: "cost",
  rupay: "rupees",
  rupaye: "rupees",
  rupee: "rupees",
  banwani: "build",
  bnwani: "build",
  banegi: "build",
  banega: "build",
  banana: "build",
  banani: "build",
  banwana: "build",
  mahine: "monthly",
  mahina: "monthly",
  maheene: "monthly",
  har: "every",
  pehle: "advance",
  pehly: "advance",
  raqam: "amount",
  hisaab: "estimate",
  andaza: "estimate",
  parlour: "salon",
  parlor: "salon",
  kapray: "clothing",
  kapre: "clothing",
  jootay: "shoes",
  tmelin: "timeline",
  timline: "timeline",
  waqt: "time",
  din: "days",
  hafta: "week",
  hafte: "weeks",
  lagta: "long",
  lagega: "long",
  lagenge: "long",
  lgta: "long",
  kaise: "how",
  kese: "how",
  kesy: "how",
  batao: "tell",
  batain: "tell",
  bata: "tell",
  chahiye: "need",
  chahye: "need",
  chaiye: "need",
  chahie: "need",
  sasta: "affordable",
  sasti: "affordable",
  jaldi: "urgent",
  jldi: "urgent",
  rabta: "contact",
  raabta: "contact",
  paymnt: "payment",
  paymet: "payment",
  revison: "revision",
  desgin: "design",
  redesgin: "redesign",
  portfolo: "portfolio",
  shukriya: "thanks",
  jazakallah: "thanks",
  meherbani: "thanks",
  thx: "thanks",
  ty: "thanks",
  salam: "hello",
  aslam: "hello",
  assalam: "hello",
  assalamualaikum: "hello",
  asalamualaikum: "hello",
  walaikum: "hello",
  aoa: "hello",
  hi: "hello",
  hey: "hello",
  helo: "hello",
  hii: "hello",
  bhai: "friend",
  janab: "friend",
  bot: "chatbot",
  cms: "blog",
  multilanguage: "multilingual",
  bilingual: "multilingual",
  arabic: "multilingual",
  auth: "login",
  signin: "login",
  signup: "login",
  accounts: "login",
};

const INDUSTRIES: Array<{ pattern: RegExp; label: string; suggestedType?: ProjectTypeId; projectSlug?: string }> = [
  { pattern: /\b(bakery|cake|pastry|sweet shop|sweets|mithai)\b/, label: "bakery", suggestedType: "website" },
  { pattern: /\b(restaurant|cafe|coffee|food|catering|pizza|burger|kitchen|home chef|tiffin|biryani|dhaba)\b/, label: "restaurant & food", suggestedType: "website" },
  { pattern: /\b(salon|barber|spa|beauty|makeup|parlour|parlor|mehndi|henna|aesthetics)\b/, label: "salon & beauty", suggestedType: "website" },
  { pattern: /\b(clinic|doctor|dentist|dental|medical|hospital|pharmacy|therapist|hakeem|lab|diagnostics|physio)\b/, label: "healthcare clinic", suggestedType: "custom", projectSlug: "fitneura" },
  { pattern: /\b(gym|fitness|trainer|yoga|coach|coaching|nutrition)\b/, label: "fitness & coaching", suggestedType: "website", projectSlug: "fitneura" },
  { pattern: /\b(clothing|fashion|apparel|boutique|dress|garments|shoes|sneakers|abayas?|unstitched|lawn|shawl|pret|menswear|kurtas?|kapray|kapre|jootay)\b/, label: "fashion brand", suggestedType: "ecommerce", projectSlug: "musarat-boutique" },
  { pattern: /\b(jewelry|jewellery|watches|perfume|cosmetics|skincare|attar|oud|fragrance|bags|handbags)\b/, label: "retail brand", suggestedType: "ecommerce", projectSlug: "musarat-boutique" },
  { pattern: /\b(electronics|gadgets|accessories|furniture|grocery|honey|dry fruits?|dates|spices|herbal|organic|tea|mart|smartphones?|mobile phones?|mobile shop)\b/, label: "product store", suggestedType: "ecommerce", projectSlug: "musarat-boutique" },
  { pattern: /\b(export|textile|leather|sports goods|surgical|sialkot|faisalabad|manufacturer|manufacturing|factory|wholesale)\b/, label: "manufacturing & export", suggestedType: "website", projectSlug: "byon-site" },
  { pattern: /\b(solar|energy|inverter|ups|battery|hvac)\b/, label: "solar & energy", suggestedType: "website" },
  { pattern: /\b(car showroom|showroom|motors|dealership|auto|cars)\b/, label: "automotive showroom", suggestedType: "website" },
  { pattern: /\b(real estate|property|realtor|architect|interior|construction|builder|builders|housing)\b/, label: "real estate & property", suggestedType: "website" },
  { pattern: /\b(umrah|hajj|hotel|guest house|travel|tour|tourism|car rental|rent a car|transport|logistics|cargo)\b/, label: "travel & booking", suggestedType: "custom" },
  { pattern: /\b(wedding|event|events|marquee|banquet|decor|planner)\b/, label: "events & weddings", suggestedType: "website" },
  { pattern: /\b(school|academy|institute|tutor|tuition|course|courses|college|coaching center|madrassa|lms)\b/, label: "education", suggestedType: "custom", projectSlug: "daurix-skills" },
  { pattern: /\b(ngo|charity|nonprofit|non-profit|foundation|welfare|mosque|masjid|trust|zakat)\b/, label: "non-profit organization", suggestedType: "website", projectSlug: "aaleimran-welfare" },
  { pattern: /\b(visa|immigration|study abroad|overseas|consultancy|lawyer|law firm|attorney|accountant|tax|consultant|consulting|agency|software house|it company)\b/, label: "service & consultancy", suggestedType: "website" },
  { pattern: /\b(photographer|photography|videographer|artist|designer|freelancer|writer|studio)\b/, label: "personal portfolio", suggestedType: "website" },
  { pattern: /\b(plumber|electrician|cleaning|repair|garage|mechanic|moving|pest control)\b/, label: "local service", suggestedType: "website" },
];

function damerauLevenshtein(a: string, b: string, maxDist = 2): number {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const dp: number[][] = Array.from({ length: la + 1 }, () =>
    new Array<number>(lb + 1).fill(0)
  );
  for (let i = 0; i <= la; i += 1) dp[i][0] = i;
  for (let j = 0; j <= lb; j += 1) dp[0][j] = j;

  for (let i = 1; i <= la; i += 1) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= lb; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[la][lb];
}

const DOMAIN_VOCAB: string[] = Array.from(
  new Set([
    ...KNOWLEDGE_BASE.flatMap((e) => e.keywords.filter((k) => k.length >= 4 && /^[a-z]+$/.test(k))),
    "website",
    "websites",
    "ecommerce",
    "shopify",
    "wordpress",
    "woocommerce",
    "sadapay",
    "nayapay",
    "easypaisa",
    "jazzcash",
    "safepay",
    "payfast",
    "delivery",
    "timeline",
    "domain",
    "hosting",
    "whatsapp",
    "revision",
    "revisions",
    "refund",
    "invoice",
    "daraz",
    "leopards",
    "postex",
    "courier",
    "couriers",
    "design",
    "package",
    "starter",
    "custom",
    "portal",
    "budget",
    "monthly",
    "retainer",
    "redesign",
    "migrate",
    "fiverr",
    "upwork",
    "webflow",
    "mobile",
    "android",
    "iphone",
    "bakery",
    "clinic",
    "boutique",
    "perfume",
    "jewelry",
    "fashion",
    "clothing",
    "restaurant",
    "standard",
    "compare",
    "analytics",
    "booking",
    "payment",
    "payments",
    "features",
    "products",
    "services",
    "estimate",
    "multilingual",
    "instagram",
    "facebook",
    "software",
    "portfolio",
    "guarantee",
    "bharosa",
    "chahiye",
    "banwani",
    "leather",
    "sialkot",
    "export",
    "umrah",
    "travel",
    "agency",
    "academy",
    "courses",
    "calculator",
    "donation",
    "musarat",
    "fitneura",
    "aaleimran",
    "daurix",
    "skills",
    "priority",
    "deadline",
    "without",
    "include",
    "upgrade",
    "scratch",
    "polish",
  ])
);

const DOMAIN_VOCAB_SET = new Set(DOMAIN_VOCAB);

const SAFE_COMMON_WORDS = new Set([
  "about", "above", "accept", "across", "actually", "after", "again", "against",
  "already", "always", "amount", "andaza", "another", "anyone", "anything", "apna",
  "apni", "around", "asking", "available", "awesome", "before", "behind", "being",
  "below", "beside", "better", "between", "beyond", "billing", "brand", "bring",
  "build", "building", "built", "business", "buyer", "buyers", "buying", "cakes",
  "cancel", "cannot", "cargo", "cause", "center", "change", "changes", "charity",
  "cheap", "cheaper", "check", "choose", "clean", "clear", "client", "clients",
  "close", "coach", "coffee", "college", "color", "colors", "coming", "company",
  "connect", "contact", "content", "continue", "could", "country", "create",
  "creating", "currently", "customer", "customers", "daily", "dates", "decor",
  "delay", "delayed", "delays", "dentist", "deposit", "different", "doctor",
  "doing", "dollar", "dollars", "during", "early", "earlier", "easier", "easily",
  "either", "email", "emails", "empty", "english", "enough", "estate", "event",
  "events", "every", "everything", "exact", "example", "existing", "extra",
  "extras", "factory", "faisalabad", "family", "faraq", "faster", "feedback",
  "final", "first", "fitness", "fixed", "focus", "focused", "forms", "found",
  "friday", "friend", "front", "fully", "furniture", "future", "gadgets",
  "garage", "getting", "giving", "global", "gmail", "going", "great", "grocery",
  "group", "growth", "guide", "hakeem", "handle", "happy", "having", "hazaar",
  "hazar", "health", "hello", "helpful", "helping", "henna", "herbal", "hisaab",
  "honey", "honge", "honest", "hospital", "hotel", "hours", "house", "ideas",
  "image", "images", "included", "includes", "including", "inquiries", "inside",
  "instead", "islamabad", "issue", "items", "janab", "karachi", "karen", "karni",
  "karna", "karwana", "keeping", "kharcha", "kitchen", "kitna", "kitne", "kitni",
  "know", "knowing", "kurta", "kurtas", "lagega", "lagenge", "lagta", "lahore",
  "landing", "laptop", "large", "later", "launch", "launching", "lawyer", "leads",
  "learn", "learning", "least", "leave", "level", "light", "limited", "lines",
  "links", "listed", "local", "login", "longer", "looking", "lower", "mahina",
  "mahine", "maheene", "making", "makeup", "manage", "march", "marquee", "masjid",
  "match", "matches", "maybe", "medical", "medium", "mehndi", "member", "members",
  "message", "might", "milega", "million", "mithai", "modern", "monday", "money",
  "month", "months", "morning", "mosque", "motors", "moving", "mujhe", "multan",
  "myself", "nahin", "needed", "needing", "never", "normal", "notes", "nothing",
  "offer", "office", "often", "online", "opening", "option", "options", "order",
  "orders", "other", "others", "outside", "owner", "owners", "pages", "paise",
  "paisy", "pakistan", "pakistani", "parlor", "parlour", "parts", "pause",
  "paying", "pehly", "pehle", "people", "perfect", "peshawar", "phase", "pharmacy",
  "phone", "phones", "photo", "photos", "physio", "piece", "pizza", "pixel",
  "place", "plain", "planner", "plans", "platform", "please", "plumber", "point",
  "policy", "possible", "prefer", "price", "prices", "pricing", "print", "private",
  "product", "profile", "project", "projects", "property", "provide", "public",
  "quality", "question", "questions", "quetta", "quick", "quickly", "quote",
  "quotes", "raabta", "rabta", "range", "raqam", "rather", "rawalpindi", "ready",
  "really", "reason", "recent", "refer", "regular", "related", "remove", "repair",
  "reply", "report", "reports", "require", "required", "reset", "result",
  "results", "retail", "revert", "review", "reviews", "right", "rough", "round",
  "rounds", "running", "rupee", "rupees", "salam", "salaam", "sales", "salon",
  "sample", "sasta", "sasti", "saturday", "saved", "saves", "saving", "schedule",
  "school", "scope", "score", "screen", "screens", "search", "second", "section",
  "sections", "secure", "seeing", "select", "selected", "selling", "sending",
  "serve", "service", "session", "setup", "share", "shawl", "sheet", "shoes",
  "short", "should", "showing", "showroom", "simple", "simply", "since", "single",
  "sites", "sizes", "small", "smart", "smooth", "social", "solar", "someone",
  "something", "sooner", "sorry", "source", "space", "speak", "specific", "speed",
  "spend", "spices", "split", "stage", "start", "starting", "state", "static",
  "stays", "steps", "still", "stock", "store", "stores", "story", "strong",
  "studio", "study", "style", "sunday", "super", "support", "sweet", "sweets",
  "switch", "system", "table", "taken", "takes", "taking", "target", "telling",
  "terms", "textile", "thank", "thanks", "their", "them", "there", "these",
  "thing", "things", "think", "third", "those", "though", "thousand", "three",
  "through", "thursday", "tiffin", "tight", "times", "title", "today", "together",
  "tomorrow", "topic", "topics", "total", "touch", "track", "traffic", "trainer",
  "trust", "trying", "tuesday", "tutor", "under", "unique", "until", "update",
  "updates", "upfront", "upload", "urgent", "users", "using", "usually", "valid",
  "value", "verify", "version", "versus", "video", "views", "visit", "visitor",
  "visitors", "wanted", "wanting", "watches", "website", "wedding", "wednesday",
  "weeks", "welcome", "welfare", "where", "whether", "which", "while", "whole",
  "wholesale", "whose", "within", "words", "worked", "working", "works", "world",
  "worldwide", "worse", "worth", "would", "write", "writer", "writing", "written",
  "wrong", "yearly", "years", "yesterday", "young", "yours", "yourself", "zakat",
]);

const EXACT_TYPO_MAP: Record<string, string> = {
  blg: "blog",
  stor: "store",
  custm: "custom",
  wbsite: "website",
  webiste: "website",
  websyte: "website",
  webside: "website",
  websit: "website",
  ecomerce: "ecommerce",
  ecommerc: "ecommerce",
  pricng: "pricing",
  prizing: "pricing",
  prise: "price",
  shipify: "shopify",
  shopfy: "shopify",
  delvery: "delivery",
  deliverry: "delivery",
  sadapye: "sadapay",
  nayapye: "nayapay",
  easypesa: "easypaisa",
  jazcash: "jazzcash",
  wordpres: "wordpress",
  bakry: "bakery",
  resturant: "restaurant",
  portfolo: "portfolio",
};

const EXTRA_SAFE_WORDS = new Set([
  "cancellations", "deliver", "delivered", "delivering", "globally",
  "locally", "portals", "revisions", "urgently", "monthly", "weekly",
]);

function isKnownWord(w: string): boolean {
  return (
    DOMAIN_VOCAB_SET.has(w) ||
    SAFE_COMMON_WORDS.has(w) ||
    EXTRA_SAFE_WORDS.has(w) ||
    STOP_WORDS.has(w) ||
    Boolean(SYNONYMS[w])
  );
}

function isKnownInflection(lower: string): boolean {
  if (lower.endsWith("s") && isKnownWord(lower.slice(0, -1))) return true;
  if (lower.endsWith("es") && isKnownWord(lower.slice(0, -2))) return true;
  if (lower.endsWith("ies") && isKnownWord(`${lower.slice(0, -3)}y`)) return true;
  if (lower.endsWith("ly") && isKnownWord(lower.slice(0, -2))) return true;
  if (
    lower.endsWith("ed") &&
    (isKnownWord(lower.slice(0, -2)) || isKnownWord(lower.slice(0, -1)))
  ) {
    return true;
  }
  if (
    lower.endsWith("ing") &&
    lower.length >= 6 &&
    (isKnownWord(lower.slice(0, -3)) || isKnownWord(`${lower.slice(0, -3)}e`))
  ) {
    return true;
  }
  return false;
}

function correctQueryTypos(raw: string): {
  corrected: string;
  replacements: Array<{ from: string; to: string }>;
} {
  const replacements: Array<{ from: string; to: string }> = [];
  const corrected = raw.replace(/\b[a-zA-Z]{3,}\b/g, (word) => {
    const lower = word.toLowerCase();
    const mapped = EXACT_TYPO_MAP[lower];
    if (mapped) {
      replacements.push({ from: lower, to: mapped });
      return mapped;
    }
    if (lower.length < 5 || isKnownWord(lower) || isKnownInflection(lower)) {
      return word;
    }
    const maxDist = lower.length >= 7 ? 2 : 1;
    let bestWord: string | null = null;
    let bestDist = maxDist + 1;
    for (const candidate of DOMAIN_VOCAB) {
      if (Math.abs(candidate.length - lower.length) > maxDist) continue;
      const sameStart =
        candidate[0] === lower[0] ||
        (candidate[0] === lower[1] && candidate[1] === lower[0]);
      if (!sameStart) continue;
      const d = damerauLevenshtein(lower, candidate, maxDist);
      if (d < bestDist) {
        bestDist = d;
        bestWord = candidate;
        if (d === 1) break;
      }
    }
    if (bestWord && bestWord !== lower) {
      replacements.push({ from: lower, to: bestWord });
      return bestWord;
    }
    return word;
  });
  return { corrected, replacements };
}

function snapshotScope(ctx?: AdvisorContext): AdvisorScopeSnapshot | undefined {
  if (!ctx?.lastType) return undefined;
  return {
    typeId: ctx.lastType,
    features: [...(ctx.lastFeatures || [])],
    sizeId: ctx.lastSize || "small",
    contentId: ctx.lastContent || "ready",
    speedId: ctx.lastSpeed || "standard",
    industryLabel: ctx.lastIndustryLabel,
    industrySlug: ctx.lastIndustrySlug,
  };
}

function scopesEqual(
  a?: AdvisorScopeSnapshot,
  b?: Partial<AdvisorContext>
): boolean {
  if (!a || !b?.lastType) return false;
  if (a.typeId !== b.lastType) return false;
  if (a.sizeId !== (b.lastSize || "small")) return false;
  if (a.contentId !== (b.lastContent || "ready")) return false;
  if (a.speedId !== (b.lastSpeed || "standard")) return false;
  const fa = [...a.features].sort().join(",");
  const fb = [...(b.lastFeatures || [])].sort().join(",");
  return fa === fb;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\.com\.pk\b/g, " compk ")
    .replace(/\.pk\b/g, " dotpk ")
    .replace(/[^a-z0-9$\-'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => SYNONYMS[tok] || tok);
}

function withArticle(label: string): string {
  const lower = label.toLowerCase();
  return `${/^[aeiou]/.test(lower) ? "an" : "a"} ${lower}`;
}

function resolveProjectCards(slugs?: string[]): ProjectPreview[] | undefined {
  if (!slugs || slugs.length === 0) return undefined;
  const cards = slugs
    .map((slug) => PROJECT_PREVIEWS[slug])
    .filter(Boolean);
  return cards.length > 0 ? cards : undefined;
}

function buildPlanUrl(
  input: EstimateInput,
  currency: CurrencyCode,
  viewResult = false
): string {
  const params = new URLSearchParams();
  params.set("type", input.typeId);
  const uniqueFeatures = Array.from(new Set(input.features));
  if (uniqueFeatures.length > 0) params.set("features", uniqueFeatures.join(","));
  if (input.sizeId !== "small") params.set("size", input.sizeId);
  if (input.contentId !== "ready") params.set("content", input.contentId);
  if (input.speedId !== "standard") params.set("speed", input.speedId);
  if (currency === "PKR") params.set("currency", "PKR");
  if (viewResult) params.set("view", "result");
  return `/plan?${params.toString()}`;
}

function buildEstimateCard(
  input: EstimateInput,
  currency: CurrencyCode
): {
  estimate: ReturnType<typeof calculateEstimate>;
  localized: ReturnType<typeof getLocalizedEstimate>;
  card: AdvisorEstimateCard;
} {
  const estimate = calculateEstimate(input);
  const localized = getLocalizedEstimate(estimate, currency);
  const card: AdvisorEstimateCard = {
    typeId: estimate.type.id,
    typeLabel: estimate.type.label,
    sizeLabel: `${estimate.size.label} (${estimate.size.rangeLabel})`,
    rangeLabel: formatRangeAmounts(localized.min, localized.max, currency, true),
    startingLabel: formatAmount(localized.startingTotal, currency),
    timeline: estimate.timeline,
    currency,
    milestones: localized.milestones.map((m) => ({
      label: `${m.percent}% ${m.label}`,
      amountLabel: formatAmount(m.amount, currency),
    })),
    lineItems: localized.lineItems.map((item) => ({
      label: item.label,
      amountLabel: item.included ? "Included" : formatAmount(item.amount, currency),
      included: item.included,
    })),
    customizeUrl: buildPlanUrl(input, currency, false),
    proposalUrl: buildPlanUrl(input, currency, true),
  };
  return { estimate, localized, card };
}

function entryToReply(
  entry: KnowledgeEntry,
  currency: CurrencyCode
): AdvisorReply {
  return {
    id: entry.id,
    title: localizeUsdText(entry.title, currency),
    response: localizeUsdText(entry.response, currency),
    bullets: entry.bullets?.map((b) => localizeUsdText(b, currency)),
    suggestions: entry.suggestions,
    projectCards: resolveProjectCards(entry.projectSlugs),
    showPricingCard: entry.showPricingCard,
    showMilestoneCard: entry.showMilestoneCard,
    plannerType: entry.plannerType,
    plannerUrl: entry.plannerType
      ? `/plan?type=${entry.plannerType}${currency === "PKR" ? "&currency=PKR" : ""}`
      : undefined,
    showContactCTA: entry.showContactCTA,
    currency,
    contextPatch: entry.plannerType
      ? { lastType: entry.plannerType, lastTopicId: entry.id }
      : { lastTopicId: entry.id },
  };
}

interface ParsedBudget {
  amount: number;
  usd: number;
  currency: CurrencyCode;
}

function parseScaledNumber(numStr: string, unit?: string): number {
  const base = parseFloat(numStr.replace(/,/g, ""));
  if (Number.isNaN(base)) return 0;
  const u = (unit || "").toLowerCase();
  if (u === "k" || u === "thousand" || u === "hazar" || u === "hazaar") {
    return Math.round(base * 1000);
  }
  if (u === "lakh" || u === "lac") {
    return Math.round(base * 100000);
  }
  return Math.round(base);
}

function extractBudget(
  lower: string,
  displayCurrency: CurrencyCode
): ParsedBudget | null {
  // Ignore package reference numbers when user asks what is inside or why
  if (
    /\b(whats|what's|what is|why|include|included|explain|about)\b.*\b(?:\$?(?:60|250|400|550)|rs\.?\s*(?:17,?000|70,?000|112,?000|154,?000)|(?:17|70|112|154),?000|17k)\b/.test(
      lower
    ) ||
    /\b(?:\$?(?:60|250|400|550)|rs\.?\s*(?:17,?000|70,?000|112,?000|154,?000)|(?:17|70|112|154),?000|17k)\b.*\b(pack|package|starter|plan|include|included)\b/.test(
      lower
    )
  ) {
    return null;
  }

  // 1. Explicit PKR patterns (Rs. 20,000, 25k PKR, 50 hazar, 1.5 lakh)
  const pkrPatterns = [
    /\b(?:rs\.?|pkr)\s*(\d[\d,]*(?:\.\d+)?)\s*(k|haza{1,2}r|thousand|lakh|lac)?\b/i,
    /\b(\d[\d,]*(?:\.\d+)?)\s*(k|haza{1,2}r|thousand|lakh|lac)?\s*(?:rs\.?|pkr|rupees?|rupaye?)\b/i,
    /\b(\d[\d,]*(?:\.\d+)?)\s*(haza{1,2}r|lakh|lac)\b/i,
  ];
  for (const regex of pkrPatterns) {
    const match = lower.match(regex);
    if (match) {
      const amount = parseScaledNumber(match[1], match[2]);
      if (amount >= 1000 && amount <= 15000000) {
        return { amount, usd: convertPkrToUsd(amount), currency: "PKR" };
      }
    }
  }

  // 2. Explicit USD patterns ($100, 100 usd, $2k)
  const usdPatterns = [
    /\$\s*(\d[\d,]*(?:\.\d+)?)\s*(k)?\b/i,
    /\b(\d[\d,]*(?:\.\d+)?)\s*(k)?\s*(?:\$|usd|dollars?|bucks)\b/i,
  ];
  for (const regex of usdPatterns) {
    const match = lower.match(regex);
    if (match) {
      const amount = parseScaledNumber(match[1], match[2]);
      if (amount >= 20 && amount <= 50000) {
        return { amount, usd: amount, currency: "USD" };
      }
    }
  }

  // 3. Unlabeled budget numbers ("budget 25k", "I have 20000", "25k website")
  // Exclude counts like "I have 20 pages", "50 products", "100 users", or "30 days".
  const NON_BUDGET_UNIT =
    /^\s*(?:pages?|screens?|products?|items?|days?|weeks?|months?|years?|people|users?|employees?|sections?|hours?|minutes?|photos?|images?|posts?|blogs?|videos?|variants?|colors?|cities|branches|staff|students?|patients?|rooms?|tables?|%|percent|skus?|orders?|members?|clients?)\b/i;

  const hasPakContext =
    displayCurrency === "PKR" ||
    /\b(pakistan|pakistani|karachi|lahore|islamabad|mera|meri|mujhe|banwani|bnwani|banegi|chahiye|chahye|kitne|kitna|dukan|bhai|salam|aoa|raast|easypaisa|jazzcash|cod)\b/.test(
      lower
    );

  const genericPatterns = [
    /\b(?:budget|around|under|max|have|only have|spend|about|upto|up to|range|sirf|bas)\s*(?:is|of|about|around|hai|he|only)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|thousand)?\b/i,
    /\b(\d{1,3})\s*(k)\b\s*(?:website|site|store|shop|app|mvp|budget|pack|package|mein|main|me|for|only)?/i,
  ];
  for (const regex of genericPatterns) {
    const match = lower.match(regex);
    if (match && match.index !== undefined) {
      const trailing = lower.slice(match.index + match[0].length);
      if (NON_BUDGET_UNIT.test(trailing)) continue;
      const amount = parseScaledNumber(match[1], match[2]);
      if (hasPakContext && amount >= 3000 && amount <= 15000000) {
        return { amount, usd: convertPkrToUsd(amount), currency: "PKR" };
      }
      if (!hasPakContext && amount >= 20 && amount <= 50000) {
        return { amount, usd: amount, currency: "USD" };
      }
      if (hasPakContext && amount >= 20 && amount <= 1500) {
        return { amount, usd: amount, currency: "USD" };
      }
    }
  }

  return null;
}

function detectProjectType(lower: string): ProjectTypeId | null {
  if (
    /\b(mobile app|android app|ios app|iphone app|phone app|flutter|playstore|app store)\b/.test(
      lower
    ) &&
    !/\b(web app|webapp|website|store)\b/.test(lower)
  ) {
    return null;
  }
  if (
    /\b(online store|online shop|ecommerce|e-commerce|ecom|storefront|sell online|shopify|cart|shopping|boutique|store|dukan|dukaan|cod|cash on delivery|safepay|payfast)\b/.test(
      lower
    )
  ) {
    return "ecommerce";
  }
  if (/\b(mvp|saas|startup app|web app|webapp|software product)\b/.test(lower)) {
    return "mvp";
  }
  if (
    /\b(portal|booking system|appointment|calculator|crm|erp|dashboard|management system|internal tool|custom tool)\b/.test(
      lower
    )
  ) {
    return "custom";
  }
  if (/\b(website|web site|landing page|site|portfolio|webiste|websyte|webside)\b/.test(lower)) {
    return "website";
  }
  return null;
}

function detectFeatures(lower: string): FeatureId[] {
  const found: FeatureId[] = [];
  if (/\b(login|log in|sign up|signup|auth|accounts?|member|membership|user profile)\b/.test(lower)) {
    found.push("auth");
  }
  if (/\b(payment|payments|stripe|safepay|payfast|jazzcash|easypaisa|cod|cash on delivery|card|checkout|pay online|billing|subscription)\b/.test(lower)) {
    found.push("payments");
  }
  if (/\b(blog|cms|edit myself|self edit|manage content|articles|news)\b/.test(lower)) {
    found.push("cms");
  }
  if (/\b(ai|chatbot|assistant|gpt|gemini|smart search|automation)\b/.test(lower)) {
    found.push("ai");
  }
  if (/\b(seo|analytics|google rank|ranking)\b/.test(lower)) {
    found.push("seo");
  }
  if (
    /\b(urdu\s+(?:site|website|version|language|support|translation)|in urdu|arabic|multilingual|multi-language|two languages|second language|bilingual|translate)\b/.test(
      lower
    )
  ) {
    found.push("multilingual");
  }
  return found;
}

function detectSpeed(lower: string): SpeedId {
  return /\b(rush|urgent|urgently|asap|quickly|hurry|tight deadline|this week|few days|jaldi|jldi)\b/.test(
    lower
  )
    ? "rush"
    : "standard";
}

function detectSize(lower: string): SizeId | null {
  const numMatch = lower.match(/\b(\d{1,2})\+?\s*[- ]?(?:pages?|screens?|views?)\b/);
  if (numMatch) {
    const count = parseInt(numMatch[1], 10);
    if (count >= 9) return "large";
    if (count >= 5) return "medium";
    return "small";
  }
  if (/\b(single page|one page|1-page|compact|small site)\b/.test(lower)) return "small";
  if (/\b(expanded|large site|big site|many pages|multi-page)\b/.test(lower)) return "large";
  if (/\b(medium size|standard size|medium site)\b/.test(lower)) return "medium";
  return null;
}

function detectContent(lower: string): ContentId | null {
  if (/\b(no content|don't have (?:text|content|copy)|write (?:the )?(?:copy|content|text)|copywriting|from scratch)\b/.test(lower)) {
    return "scratch";
  }
  if (/\b(rough notes|light polish|polish (?:my )?(?:copy|text)|edit my text)\b/.test(lower)) {
    return "polish";
  }
  if (/\b(content ready|text ready|already have (?:text|content|copy))\b/.test(lower)) {
    return "ready";
  }
  return null;
}

function detectDeadlineDays(lower: string): number | null {
  const numDay = lower.match(/\b(?:in|within|under|next|for|sirf)?\s*(\d{1,2})\s*(?:days?|din)\b/);
  if (numDay && /\b(in|within|under|ready|deliver|delivery|finish|launch|need|chahiye|milega|mein|me|by|before|deadline|done)\b/.test(lower)) {
    const n = parseInt(numDay[1], 10);
    if (n >= 1 && n <= 90) return n;
  }
  const numWeek = lower.match(/\b(\d{1,2})\s*(?:weeks?|wks?|hafta|hafte|hafton)\b/);
  if (numWeek && /\b(in|within|under|ready|deliver|delivery|finish|launch|need|chahiye|milega|mein|me|by|before|deadline|done)\b/.test(lower)) {
    const n = parseInt(numWeek[1], 10);
    if (n >= 1 && n <= 16) return n * 7;
  }
  const numMonth = lower.match(/\b(\d)\s*(?:months?|mahina|mahine|maheene)\b/);
  if (numMonth && /\b(in|within|under|ready|deliver|delivery|finish|launch|need|chahiye|milega|mein|me|by|before|deadline|done)\b/.test(lower)) {
    const n = parseInt(numMonth[1], 10);
    if (n >= 1 && n <= 4) return n * 30;
  }
  if (/\b(by|before)\s+(?:next month|end of (?:the )?month)\b/.test(lower)) return 30;
  if (/\b(by|before)\s+next week\b/.test(lower)) return 7;
  if (/\b(by|before)\s+(?:this )?(?:friday|weekend)\b/.test(lower)) return 5;
  return null;
}

function tryBuildPortfolioLikeReply(
  lower: string,
  currency: CurrencyCode
): AdvisorReply | null {
  const wantsSimilar = /\b(like|similar|jaisa|jaisi|build|want|need|estimate|cost|price)\b/.test(lower);
  if (!wantsSimilar) return null;

  const make = (
    slug: string,
    titleName: string,
    input: EstimateInput,
    note: string
  ): AdvisorReply => {
    const { estimate, card } = buildEstimateCard(input, currency);
    return {
      id: `portfolio-like-${slug}`,
      title: `Build Similar to ${titleName}`,
      response: `${note} Here's a realistic starting estimate (${estimate.timeline}) — ask me to adjust pages, add features, or switch pace:`,
      estimateCard: card,
      projectCards: resolveProjectCards([slug]),
      suggestions: [
        "How much upfront?",
        "How long will it take?",
        "Compare with starter",
      ],
      plannerType: input.typeId,
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency,
      contextPatch: {
        lastType: input.typeId,
        lastFeatures: input.features,
        lastSize: input.sizeId,
        lastContent: input.contentId,
        lastSpeed: input.speedId,
        lastIndustrySlug: slug,
      },
    };
  };

  if (/\bmusarat\b/.test(lower)) {
    return make(
      "musarat-boutique",
      "Musarat Boutique",
      { typeId: "ecommerce", features: ["seo"], sizeId: "medium", contentId: "ready", speedId: "standard" },
      "A fast custom storefront like Musarat Boutique supports COD, Safepay/PayFast, or Shopify + Stripe with 5–8 core pages and SEO."
    );
  }
  if (/\bfitneura\b/.test(lower)) {
    return make(
      "fitneura",
      "FitNeura",
      { typeId: "custom", features: ["seo"], sizeId: "medium", contentId: "ready", speedId: "standard" },
      "An interactive calculator or booking portal like FitNeura fits our Custom Portal package with 5–8 structured views."
    );
  }
  if (/\bbyon\b/.test(lower)) {
    return make(
      "byon-site",
      "Byon.site",
      { typeId: "mvp", features: [], sizeId: "medium", contentId: "ready", speedId: "standard" },
      "A specialized browser tool or SaaS web app like Byon.site fits our Startup MVP tier with accounts and core interactive workflows."
    );
  }
  if (/\baale\s*[-]?\s*imran\b/.test(lower)) {
    return make(
      "aaleimran-welfare",
      "Aaleimran Organization",
      { typeId: "custom", features: ["payments"], sizeId: "small", contentId: "ready", speedId: "standard" },
      "A transparent NGO & donation-tracking site like Aaleimran fits a Custom Portal with impact metrics and payment setup."
    );
  }
  if (/\bdaurix skills\b/.test(lower) || (/\bacademy\b/.test(lower) && /\bskills\b/.test(lower))) {
    return make(
      "daurix-skills",
      "Daurix Skills",
      { typeId: "mvp", features: ["ai"], sizeId: "medium", contentId: "ready", speedId: "standard" },
      "An academy or AI-powered assessment platform like Daurix Skills fits our Startup MVP tier (includes logins & DB) plus AI features."
    );
  }
  if (/\bestimate with cod\b|\bcod & safepay estimate\b/.test(lower)) {
    const input: EstimateInput = {
      typeId: "ecommerce",
      features: [],
      sizeId: "small",
      contentId: "ready",
      speedId: "standard",
    };
    const { estimate, card } = buildEstimateCard(input, currency);
    return {
      id: "portfolio-like-cod-store",
      title: "Online Store with COD & Safepay",
      response: `COD, WhatsApp ordering, and Safepay/PayFast setup are included right inside our Online Store base (${estimate.timeline}):`,
      estimateCard: card,
      projectCards: resolveProjectCards(["musarat-boutique"]),
      suggestions: [
        "How do TCS, Leopards, PostEx & Trax connect?",
        "Add blog & SEO",
        "Can I pay in PKR or USD?",
      ],
      plannerType: "ecommerce",
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency,
      contextPatch: {
        lastType: "ecommerce",
        lastFeatures: [],
        lastSize: "small",
        lastContent: "ready",
        lastSpeed: "standard",
        lastIndustrySlug: "musarat-boutique",
      },
    };
  }
  return null;
}

function tryBuildDeadlineReply(
  lower: string,
  currency: CurrencyCode,
  context?: AdvisorContext
): AdvisorReply | null {
  const days = detectDeadlineDays(lower);
  if (days === null) return null;
  // Avoid hijacking "what happens if I get delayed" or generic support questions
  if (/\b(refund|support|pause|delay|after launch|bug)\b/.test(lower)) return null;

  const explicitType = detectProjectType(lower);
  const typeId = explicitType || context?.lastType || "website";
  const hasScopeOrIntent =
    Boolean(explicitType) ||
    Boolean(context?.lastType) ||
    /\b(ready|deliver|delivery|finish|launch|can you|deadline|milega)\b/.test(lower);
  if (!hasScopeOrIntent) return null;

  const baseInput: EstimateInput = {
    typeId,
    features: !explicitType && context?.lastFeatures ? [...context.lastFeatures] : detectFeatures(lower),
    sizeId: detectSize(lower) ?? (!explicitType && context?.lastSize ? context.lastSize : "small"),
    contentId: detectContent(lower) ?? (!explicitType && context?.lastContent ? context.lastContent : "ready"),
    speedId: "standard",
  };
  const std = buildEstimateCard({ ...baseInput, speedId: "standard" }, currency);
  const rush = buildEstimateCard({ ...baseInput, speedId: "rush" }, currency);
  const rushDiff = rush.localized.startingTotal - std.localized.startingTotal;
  const label = days === 7 ? "1 week (7 days)" : days === 14 ? "2 weeks (14 days)" : days === 30 ? "1 month (~30 days)" : `${days} days`;

  if (days >= std.estimate.maxDays) {
    return {
      id: `deadline-fits-${typeId}-${days}`,
      title: `Deadline Check: ${label} Fits Standard Pace`,
      response: `Good news — ${label} comfortably covers Standard Pace (${std.estimate.timeline}) for your ${std.estimate.type.label}, so you don't need to pay a rush fee:`,
      estimateCard: std.card,
      suggestions: ["How much upfront?", "What do you need from me to start?", "Can I pay in PKR or USD?"],
      plannerType: typeId,
      plannerUrl: std.card.proposalUrl,
      showContactCTA: true,
      currency,
      contextPatch: {
        lastType: typeId,
        lastFeatures: baseInput.features,
        lastSize: baseInput.sizeId,
        lastContent: baseInput.contentId,
        lastSpeed: "standard",
      },
    };
  }

  if (days >= rush.estimate.minDays) {
    return {
      id: `deadline-rush-${typeId}-${days}`,
      title: `Deadline Check: ${label} Needs Priority Rush`,
      response: `${label} is tight for Standard Pace (${std.estimate.timeline}), so we recommend Priority Rush (${rush.estimate.timeline}) — adds ${formatAmount(rushDiff, currency)} assuming your logo and text are ready on day one:`,
      estimateCard: rush.card,
      suggestions: [
        "Switch to standard speed",
        "Compare with starter",
        "What do you need from me to start?",
      ],
      plannerType: typeId,
      plannerUrl: rush.card.proposalUrl,
      showContactCTA: true,
      currency,
      contextPatch: {
        lastType: typeId,
        lastFeatures: baseInput.features,
        lastSize: baseInput.sizeId,
        lastContent: baseInput.contentId,
        lastSpeed: "rush",
      },
    };
  }

  const starterRush = buildEstimateCard(
    { typeId: "website", features: [], sizeId: "small", contentId: "ready", speedId: "rush" },
    currency
  );
  return {
    id: `deadline-tight-${typeId}-${days}`,
    title: `Deadline Check: ${label} Is Very Tight`,
    response: `To be honest, even Priority Rush for a ${rush.estimate.type.label} typically needs ${rush.estimate.timeline}. To hit ${label}, the safest path is launching a focused Phase 1 Starter page first (${starterRush.estimate.timeline}) and rolling out the remaining features right after:`,
    estimateCard: starterRush.card,
    suggestions: [
      "What's included in the $60 pack?",
      "Standard vs rush delivery",
      "How do I contact you?",
    ],
    plannerType: "website",
    plannerUrl: starterRush.card.customizeUrl,
    showContactCTA: true,
    currency,
  };
}

function tryBuildComparisonReply(
  lower: string,
  currency: CurrencyCode
): AdvisorReply | null {
  if (!/\b(vs\.?|versus|compare|comparison|difference between|better than|or a|ya)\b/.test(lower)) {
    return null;
  }

  const has = (re: RegExp) => re.test(lower);
  const p = (usd: number) => formatPrice(usd, currency);

  if (has(/\b(shopify)\b/) && has(/\b(custom|next\.?js|react|code)\b/)) {
    return {
      id: "compare-shopify-custom",
      title: "Shopify vs. Custom Next.js Store",
      response: "Both work well — the right pick depends on your catalog size, monthly budget, and checkout needs:",
      comparison: {
        leftTitle: "Shopify Store",
        rightTitle: "Custom Next.js Store",
        rows: [
          { label: "Starting build", left: `From ${p(250)}`, right: `From ${p(250)}` },
          { label: "Monthly fee", left: "Shopify plan (~$29+/mo)", right: `${currency === "PKR" ? "Rs. 0" : "$0"} starter hosting` },
          { label: "PK checkout", left: "COD + local gateway apps", right: "Native COD, WhatsApp, Safepay/PayFast" },
          { label: "Best for", left: "Large 100+ SKU ops & apps", right: "Fast speed & zero monthly lock-in" },
        ],
        verdict: "Want zero monthly platform fees and faster mobile speed? Pick Custom. Want built-in Shopify apps & POS? Pick Shopify.",
      },
      suggestions: [
        "Do you support COD, Safepay & PayFast?",
        "Show me Musarat Boutique",
        "Are there any monthly charges or hidden fees?",
      ],
      plannerType: "ecommerce",
      plannerUrl: `/plan?type=ecommerce${currency === "PKR" ? "&currency=PKR" : ""}`,
      showContactCTA: true,
      currency,
      contextPatch: { lastType: "ecommerce" },
    };
  }

  if (has(/\b(wordpress|woocommerce|wp)\b/) && has(/\b(custom|next\.?js|react|code)\b/)) {
    return {
      id: "compare-wordpress-custom",
      title: "WordPress vs. Custom Next.js",
      response: "Here's why we build custom React & Next.js sites instead of heavy WordPress templates:",
      comparison: {
        leftTitle: "WordPress",
        rightTitle: "Daurix Custom Build",
        rows: [
          { label: "Page speed", left: "Slows down with plugins", right: "Instant mobile load times" },
          { label: "Maintenance", left: "Frequent plugin updates", right: "Zero plugins to break" },
          { label: "Hosting", left: "Paid PHP hosting required", right: "Free starter tier available" },
          { label: "Security", left: "Frequent plugin targets", right: "Static/server-hardened" },
        ],
        verdict: "You still get easy editing anytime by adding our Blog & CMS option — without the bloat or security headaches.",
      },
      suggestions: [
        "Are there any monthly charges or hidden fees?",
        "Do I own 100% of my website?",
        "What are your prices?",
      ],
      showContactCTA: true,
      currency,
    };
  }

  if (
    has(/\b(wix|fiverr|upwork|canva|squarespace)\b/) &&
    has(/\b(custom|daurix|next\.?js|react|code|you|your|website|site|store|agency|cheap|gig|gigs)\b|\bvs\.?\b|\bversus\b/)
  ) {
    return {
      id: "compare-wix-custom",
      title: "Wix / Cheap Fiverr vs. Daurix Custom",
      response: "Here's how a custom Daurix build compares to DIY Wix builders and cheap recycled Fiverr gigs:",
      comparison: {
        leftTitle: "Wix / Cheap Fiverr",
        rightTitle: "Daurix Custom Build",
        rows: [
          { label: "Code ownership", left: "Locked to Wix / template", right: "100% yours to keep" },
          { label: "Monthly platform", left: "$17+/mo on Wix plans", right: `${currency === "PKR" ? "Rs. 0" : "$0"} starter hosting` },
          { label: "Mobile speed", left: "Often heavy & slow", right: "Fast Next.js on 3G/4G" },
          { label: "After launch", left: "DIY or hard-to-reach seller", right: "14–21 days free fixes" },
        ],
        verdict: "You also pay in 40/30/30 milestones tied to live previews — starting from just $60 on the exact same codebase you can scale later.",
      },
      suggestions: [
        "Why is the starter site $60?",
        "Do I own my code and website?",
        "Show me your past work",
      ],
      showContactCTA: true,
      currency,
    };
  }

  if (has(/\b(standard|normal|regular)\b/) && has(/\b(rush|urgent|fast|priority)\b/)) {
    return {
      id: "compare-standard-rush",
      title: "Standard Pace vs. Priority Rush",
      response: "Choose Standard for best value, or Priority Rush when you have a fixed launch date or campaign:",
      comparison: {
        leftTitle: "Standard Pace",
        rightTitle: "Priority Rush",
        rows: [
          { label: "Extra fee", left: "None (0%)", right: `+25% (min ${p(30)})` },
          { label: "Starter site", left: "1–2 weeks", right: "5–7 days" },
          { label: "Online store", left: "2–4 weeks", right: "~2–3 weeks" },
          { label: "Review cadence", left: "Weekly live previews", right: "Daily sprint check-ins" },
        ],
        verdict: "Rush works best when your logo, wording, and photos are already ready to share on day one.",
      },
      suggestions: [
        "What do I need to prepare before starting?",
        "How do payments work?",
        "What are your prices?",
      ],
      showContactCTA: true,
      currency,
    };
  }

  if (has(/\b(instagram|insta|daraz|facebook)\b/) && has(/\b(website|store|site|shop)\b/)) {
    return {
      id: "compare-social-store",
      title: "Instagram / Daraz vs. Own Store",
      response: "Social apps bring discovery; your own store captures orders without commissions or endless DMs:",
      comparison: {
        leftTitle: "Instagram / Daraz",
        rightTitle: "Your Own Store",
        rows: [
          { label: "Commission", left: "Daraz takes per-order %", right: "0% commission" },
          { label: "Ordering", left: "Manual DMs & replies", right: "24/7 cart, COD & WhatsApp" },
          { label: "Customer data", left: "Owned by the platform", right: "100% yours + Meta Pixel" },
          { label: "Trust & brand", left: "Shared layout with rivals", right: "Your own .com / .pk brand" },
        ],
        verdict: "Keep Instagram for reach and point every post/bio straight to your own store for checkout.",
      },
      suggestions: [
        "Do you support COD, Safepay & PayFast?",
        "Tell me about online stores",
        "Can I use a .pk or .com.pk domain?",
      ],
      plannerType: "ecommerce",
      plannerUrl: `/plan?type=ecommerce${currency === "PKR" ? "&currency=PKR" : ""}`,
      showContactCTA: true,
      currency,
      contextPatch: { lastType: "ecommerce" },
    };
  }

  if (has(/\b(store|ecommerce|shop|dukan)\b/) && has(/\b(mvp|web app|saas|app)\b/)) {
    return {
      id: "compare-store-mvp",
      title: "Online Store vs. Startup MVP",
      response: "Here's the practical difference between launching an Online Store and a full Startup MVP:",
      comparison: {
        leftTitle: "Online Store",
        rightTitle: "Startup MVP / App",
        rows: [
          { label: "Starting price", left: `From ${p(250)}`, right: `From ${p(550)}` },
          { label: "Timeline", left: "2–4 weeks", right: "3–6 weeks" },
          { label: "Core focus", left: "Catalog, cart & checkout", right: "Logins, database & workflows" },
          { label: "Post-launch fix", left: "14 days free", right: "21 days free" },
        ],
        verdict: "Selling physical/digital products? Pick Online Store. Building a software product with dashboards? Pick Startup MVP.",
      },
      suggestions: [
        "Show me Musarat Boutique",
        "Show me BYON Site",
        "Can I start with $60 and upgrade later?",
      ],
      showContactCTA: true,
      currency,
    };
  }

  if (has(/\b(website|starter|site|landing)\b/) && has(/\b(store|ecommerce|shop|dukan)\b/)) {
    return {
      id: "compare-website-store",
      title: "Starter Website vs. Online Store",
      response: "Compare our two most popular packages — you can also start with the Starter site and upgrade later:",
      comparison: {
        leftTitle: "Starter Website",
        rightTitle: "Online Store",
        rows: [
          { label: "Starting price", left: `From ${p(60)}`, right: `From ${p(250)}` },
          { label: "Timeline", left: "1–2 weeks", right: "2–4 weeks" },
          { label: "How buyers order", left: "Contact form & WhatsApp", right: "Full cart, COD & gateway" },
          { label: "Best for", left: "Services, brands, quick launch", right: "10+ products & direct sales" },
        ],
        verdict: "Just starting out with a few products? Launch the Starter site with WhatsApp orders first, then upgrade seamlessly.",
      },
      suggestions: [
        "What's in the $60 pack?",
        "Do you support COD, Safepay & PayFast?",
        "Can I start with $60 and upgrade later?",
      ],
      showContactCTA: true,
      currency,
    };
  }

  if (has(/\b(website|starter|site)\b/) && has(/\b(mvp|web app|saas|portal)\b/)) {
    return {
      id: "compare-website-mvp",
      title: "Business Website vs. Startup MVP",
      response: "A Business Website showcases your brand and captures leads; an MVP is a working software product:",
      comparison: {
        leftTitle: "Business Website",
        rightTitle: "Startup MVP / App",
        rows: [
          { label: "Starting price", left: `From ${p(60)}`, right: `From ${p(550)}` },
          { label: "Timeline", left: "1–2 weeks", right: "3–6 weeks" },
          { label: "Includes", left: "Pages, SEO & inquiry form", right: "Accounts, DB & dashboard" },
          { label: "Post-launch fix", left: "14 days free", right: "21 days free" },
        ],
        verdict: "Testing an idea with investors first? Start with a crisp landing page to collect sign-ups before building the full MVP.",
      },
      suggestions: [
        "What's in the $60 pack?",
        "How do payments work?",
        "Can I start with $60 and upgrade later?",
      ],
      showContactCTA: true,
      currency,
    };
  }

  return null;
}

function tryBuildFollowUpReply(
  lower: string,
  displayCurrency: CurrencyCode,
  context?: AdvisorContext
): AdvisorReply | null {
  if (!context?.lastType) return null;

  const baseInput: EstimateInput = {
    typeId: context.lastType,
    features: [...(context.lastFeatures || [])],
    sizeId: context.lastSize || "small",
    contentId: context.lastContent || "ready",
    speedId: context.lastSpeed || "standard",
  };
  const baseType = PROJECT_TYPES.find((t) => t.id === baseInput.typeId)!;
  const newExplicitType = detectProjectType(lower);
  const isPureContextFollowUp = !newExplicitType || newExplicitType === baseInput.typeId;

  // 0a. Undo last scope change
  if (
    /^(undo|go back|revert|undo last|undo that|undo last change|previous estimate|pichla wapis|wapis karo)[!.,\s]*$/i.test(
      lower
    )
  ) {
    if (!context.previousScope) {
      return {
        id: "followup-undo-empty",
        title: "Nothing to Undo Yet",
        response:
          "There isn't a previous scope step saved yet. Try adding or removing a feature first, and you can undo anytime.",
        suggestions: ["What if I add a blog?", "How much upfront?", "Compare with starter"],
        currency: displayCurrency,
      };
    }
    const prev = context.previousScope;
    const restoredInput: EstimateInput = {
      typeId: prev.typeId,
      features: [...prev.features],
      sizeId: prev.sizeId,
      contentId: prev.contentId,
      speedId: prev.speedId,
    };
    const { estimate, card } = buildEstimateCard(restoredInput, displayCurrency);
    return {
      id: "followup-undo",
      title: `Restored: ${estimate.type.label}`,
      response: `Undid your last change — here's your previous ${estimate.type.label} estimate (${card.rangeLabel}, ${estimate.timeline}):`,
      estimateCard: card,
      suggestions: ["How much upfront?", "How long will it take?", "Compare with starter"],
      plannerType: restoredInput.typeId,
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency: displayCurrency,
      contextPatch: {
        lastType: restoredInput.typeId,
        lastFeatures: restoredInput.features,
        lastSize: restoredInput.sizeId,
        lastContent: restoredInput.contentId,
        lastSpeed: restoredInput.speedId,
        lastIndustryLabel: prev.industryLabel,
        lastIndustrySlug: prev.industrySlug,
        previousScope: undefined,
      },
    };
  }

  // 0b. Dynamic "compare with starter/store/portal/mvp/standard" against active scope
  if (
    /\b(compare(?: this| it)? (?:with|to|against)|vs\.?\s+(?:starter|store|portal|mvp|standard)|muqabla)\b/.test(
      lower
    ) &&
    !/\b(shopify|wordpress|wix|fiverr|daraz|instagram)\b/.test(lower)
  ) {
    let targetLabel = "Starter Website";
    let targetInput: EstimateInput = {
      typeId: "website",
      features: [],
      sizeId: "small",
      contentId: "ready",
      speedId: "standard",
    };
    if (/\b(store|ecommerce)\b/.test(lower)) {
      targetLabel = "Online Store (Base)";
      targetInput = { ...targetInput, typeId: "ecommerce" };
    } else if (/\bportal\b/.test(lower)) {
      targetLabel = "Custom Portal (Base)";
      targetInput = { ...targetInput, typeId: "custom" };
    } else if (/\bmvp\b/.test(lower)) {
      targetLabel = "Startup MVP (Base)";
      targetInput = { ...targetInput, typeId: "mvp" };
    } else if (/\bstandard\b/.test(lower) && baseInput.speedId === "rush") {
      targetLabel = "Same Scope (Standard)";
      targetInput = { ...baseInput, speedId: "standard" };
    }

    const cur = buildEstimateCard(baseInput, displayCurrency);
    const alt = buildEstimateCard(targetInput, displayCurrency);
    const diff = cur.localized.startingTotal - alt.localized.startingTotal;
    const verdict =
      diff === 0
        ? "Both options start at the exact same estimate."
        : diff > 0
          ? `${targetLabel} saves ${formatAmount(diff, displayCurrency)} upfront — great if you want to launch leaner and upgrade later.`
          : `Your current pick is ${formatAmount(Math.abs(diff), displayCurrency)} less to start than ${targetLabel}.`;

    return {
      id: `followup-compare-${baseInput.typeId}-${targetInput.typeId}`,
      title: `Your Scope vs. ${targetLabel}`,
      response: "Here's a live side-by-side comparison using your active estimate:",
      comparison: {
        leftTitle: `Your Pick (${cur.estimate.type.shortLabel})`,
        rightTitle: targetLabel,
        rows: [
          { label: "Budget range", left: cur.card.rangeLabel, right: alt.card.rangeLabel },
          {
            label: "40% kickoff",
            left: formatAmount(cur.localized.milestones[0].amount, displayCurrency),
            right: formatAmount(alt.localized.milestones[0].amount, displayCurrency),
          },
          { label: "Timeline", left: cur.estimate.timeline, right: alt.estimate.timeline },
          { label: "Size / pace", left: `${cur.estimate.size.label} · ${cur.estimate.speed.id === "rush" ? "Rush" : "Std"}`, right: `${alt.estimate.size.label} · ${alt.estimate.speed.id === "rush" ? "Rush" : "Std"}` },
        ],
        verdict,
      },
      suggestions: ["How much upfront?", "What's included in the $60 pack?", "Can I start with $60 and upgrade later?"],
      plannerType: baseInput.typeId,
      plannerUrl: cur.card.proposalUrl,
      showContactCTA: true,
      currency: displayCurrency,
    };
  }

  // 1. Multi-change follow-ups: add/remove features, size, content, speed, or switch type
  const hasRemoveWord = /\b(without|remove|drop|skip|no rush|standard pace|standard speed|cancel rush|cancel|no blog|no seo|no ai|no login|no auth|hata|hatao|hatado)\b/.test(lower);
  const hasAddWord = /\b(add|also|plus|include|with|what if|and what about|make it|upgrade to|change to|switch to|too)\b/.test(lower);
  const wantsTypeSwitch =
    Boolean(newExplicitType) &&
    newExplicitType !== baseInput.typeId &&
    /\b(switch to|change to|make it|upgrade to|turn (?:it )?into)\b/.test(lower);
  const mentionedFeatures = detectFeatures(lower);
  const mentionedSize = detectSize(lower);
  const mentionedContent = detectContent(lower);
  const mentionedRush = /\b(rush|urgent|faster|asap|priority|jaldi)\b/.test(lower);
  const mentionedStandardSpeed = /\b(no rush|without rush|drop rush|remove rush|cancel rush|standard speed|standard pace|normal speed)\b/.test(lower);

  if (
    (isPureContextFollowUp || wantsTypeSwitch) &&
    (hasRemoveWord || hasAddWord || wantsTypeSwitch || mentionedSize !== null || mentionedContent !== null || (mentionedRush && /\b(make|if|for|it|rush|faster|what about)\b/.test(lower))) &&
    (mentionedFeatures.length > 0 || mentionedSize !== null || mentionedContent !== null || mentionedRush || mentionedStandardSpeed || wantsTypeSwitch) &&
    !/\b(do you support|can you|do you accept|how do you|what is|explain)\b/.test(lower)
  ) {
    const nextFeatures = new Set<FeatureId>(baseInput.features);
    let nextSpeed: SpeedId = baseInput.speedId;
    let nextSize: SizeId = baseInput.sizeId;
    let nextContent: ContentId = baseInput.contentId;
    const nextType: ProjectTypeId = wantsTypeSwitch && newExplicitType ? newExplicitType : baseInput.typeId;
    const appliedNotes: string[] = [];

    if (wantsTypeSwitch && newExplicitType) {
      const tObj = PROJECT_TYPES.find((t) => t.id === newExplicitType);
      if (tObj) appliedNotes.push(`switched to ${tObj.label}`);
      // Strip features now included in the new base type
      for (const fId of Array.from(nextFeatures)) {
        if (FEATURE_OPTIONS.find((f) => f.id === fId)?.includedIn?.includes(newExplicitType)) {
          nextFeatures.delete(fId);
        }
      }
    }

    // Parse clause by clause so "add blog and SEO, switch to 10 pages, drop rush" works accurately
    const clauses = lower
      .split(/\s*(?:,|;|\bbut\b|\band\b|\balso\b|\bplus\b|&)\s*/i)
      .map((c) => c.trim())
      .filter(Boolean);

    let lastPolarity: "add" | "remove" = hasRemoveWord && !hasAddWord ? "remove" : "add";
    for (const clause of clauses) {
      const clauseRemoves = /\b(without|remove|drop|skip|cancel|no|hata|hatao|hatado)\b/.test(clause);
      const clauseAdds = /\b(add|include|with|upgrade|enable|keep)\b/.test(clause);
      const polarity: "add" | "remove" = clauseRemoves
        ? "remove"
        : clauseAdds
          ? "add"
          : lastPolarity;
      lastPolarity = polarity;

      const cFeatures = detectFeatures(clause);
      for (const f of cFeatures) {
        const label = FEATURE_OPTIONS.find((opt) => opt.id === f)?.shortLabel || f;
        if (polarity === "remove") {
          if (nextFeatures.delete(f)) appliedNotes.push(`removed ${label}`);
        } else {
          if (!nextFeatures.has(f)) {
            nextFeatures.add(f);
            appliedNotes.push(`added ${label}`);
          }
        }
      }

      const cSize = detectSize(clause);
      if (cSize && cSize !== nextSize) {
        nextSize = cSize;
        const sObj = SIZE_OPTIONS.find((s) => s.id === cSize);
        if (sObj) appliedNotes.push(`${sObj.label} (${sObj.rangeLabel})`);
      }

      const cContent = detectContent(clause);
      if (cContent && cContent !== nextContent) {
        nextContent = cContent;
        const ctObj = CONTENT_OPTIONS.find((c) => c.id === cContent);
        if (ctObj) appliedNotes.push(ctObj.label);
      }

      if (/\b(standard speed|standard pace|normal speed)\b/.test(clause)) {
        if (nextSpeed !== "standard") {
          nextSpeed = "standard";
          appliedNotes.push("Standard Pace");
        }
      } else if (/\b(rush|urgent|faster|asap|priority|jaldi)\b/.test(clause)) {
        const targetSpeed: SpeedId = polarity === "remove" ? "standard" : "rush";
        if (nextSpeed !== targetSpeed) {
          nextSpeed = targetSpeed;
          appliedNotes.push(targetSpeed === "rush" ? "Priority Rush" : "Standard Pace");
        }
      }
    }

    if (mentionedStandardSpeed && nextSpeed !== "standard") {
      nextSpeed = "standard";
      appliedNotes.push("Standard Pace");
    }

    const nextInput: EstimateInput = {
      typeId: nextType,
      features: Array.from(nextFeatures),
      sizeId: nextSize,
      contentId: nextContent,
      speedId: nextSpeed,
    };

    const prev = getLocalizedEstimate(calculateEstimate(baseInput), displayCurrency);
    const { estimate, localized, card } = buildEstimateCard(nextInput, displayCurrency);
    const diff = localized.startingTotal - prev.startingTotal;
    const diffText =
      diff === 0
        ? "Your starting total stays the same"
        : diff > 0
          ? `Adds ${formatAmount(diff, displayCurrency)} to the starting estimate`
          : `Saves ${formatAmount(Math.abs(diff), displayCurrency)} on the starting estimate`;

    const activeExtras = estimate.selectedFeatures.map((f) => f.shortLabel);
    const changeSummary =
      appliedNotes.length > 0
        ? appliedNotes.join(" · ")
        : [
            estimate.size.label,
            ...(activeExtras.length > 0 ? activeExtras : ["core essentials"]),
            estimate.speed.id === "rush" ? "Priority Rush" : "Standard Pace",
          ].join(" · ");

    return {
      id: `followup-update-${nextInput.typeId}-${nextInput.features.join("-")}-${nextInput.sizeId}-${nextInput.speedId}`,
      title: `Updated Estimate: ${estimate.type.label}`,
      response: `Updated your ${estimate.type.label} (${changeSummary}). ${diffText} — estimated at ${card.rangeLabel} (${estimate.timeline}):`,
      estimateCard: card,
      suggestions: [
        "How much upfront?",
        "Compare with starter",
        "Undo last change",
      ],
      plannerType: nextInput.typeId,
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency: displayCurrency,
      contextPatch: {
        lastType: nextInput.typeId,
        lastFeatures: nextInput.features,
        lastSize: nextInput.sizeId,
        lastContent: nextInput.contentId,
        lastSpeed: nextInput.speedId,
      },
    };
  }

  // 2. Context-aware timeline question ("how long will it take?", "kitna time lagega?")
  if (
    isPureContextFollowUp &&
    lower.split(/\s+/).length <= 8 &&
    /\b(how long|timeline|kitna time|kitna waqt|kitne din|kitne hafte|when (?:can|will) it|turnaround)\b/.test(lower)
  ) {
    const { estimate, card } = buildEstimateCard(baseInput, displayCurrency);
    return {
      id: `followup-timeline-${baseInput.typeId}`,
      title: `Timeline for Your ${baseType.label}`,
      response: `For your ${baseType.label} (${estimate.size.rangeLabel}, ${estimate.speed.label.toLowerCase()}), typical delivery is ${estimate.timeline}:`,
      bullets: estimate.phases.map(
        (ph) => `${ph.step}. ${ph.label} (${ph.window}) — ${ph.detail}`
      ),
      suggestions: [
        baseInput.speedId === "standard" ? "What if I make it rush?" : "Switch to standard speed",
        "How much upfront?",
        "What do I need to prepare before starting?",
      ],
      plannerType: baseInput.typeId,
      plannerUrl: card.proposalUrl,
      showContactCTA: true,
      currency: displayCurrency,
    };
  }

  // 3. Context-aware payment split question ("how much upfront?", "advance kitna?", "break down payments")
  if (
    isPureContextFollowUp &&
    lower.split(/\s+/).length <= 8 &&
    /\b(upfront|advance|deposit|kickoff|break down|breakdown|installment|first payment|pehle kitne|kitna advance|milestones?)\b/.test(lower) &&
    !/\b(how do payments work|refund|cancel)\b/.test(lower)
  ) {
    const { estimate, localized, card } = buildEstimateCard(baseInput, displayCurrency);
    return {
      id: `followup-payments-${baseInput.typeId}`,
      title: `Payment Split: ${baseType.label}`,
      response: `On a starting estimate of ${card.startingLabel} for your ${estimate.type.label}, the 40 / 30 / 30 split breaks down like this:`,
      bullets: localized.milestones.map(
        (m) => `${m.percent}% ${m.label} — ${formatAmount(m.amount, displayCurrency)} (${m.when.toLowerCase()})`
      ),
      suggestions: [
        "Can I pay in PKR or USD?",
        "How long will it take?",
        "What about refunds or cancellations?",
      ],
      plannerType: baseInput.typeId,
      plannerUrl: card.proposalUrl,
      showContactCTA: true,
      currency: displayCurrency,
    };
  }

  // 4. Context-aware example request ("show me an example")
  if (
    isPureContextFollowUp &&
    lower.split(/\s+/).length <= 7 &&
    /\b(example|sample|similar|show me one|demo)\b/.test(lower)
  ) {
    const { estimate } = buildEstimateCard(baseInput, displayCurrency);
    const slug = context.lastIndustrySlug || estimate.recommendedProjectSlug;
    return {
      id: `followup-example-${slug}`,
      title: `Relevant ${baseType.shortLabel} Build`,
      response: `Here's the closest live project in our portfolio for ${withArticle(baseType.label)}:`,
      projectCards: resolveProjectCards([slug]),
      suggestions: [
        "Show me your past work",
        "How much upfront?",
        "What are your prices?",
      ],
      plannerType: baseInput.typeId,
      plannerUrl: buildPlanUrl(baseInput, displayCurrency),
      showContactCTA: true,
      currency: displayCurrency,
    };
  }

  return null;
}

function tryBuildCustomScenarioReply(
  rawQuery: string,
  displayCurrency: CurrencyCode,
  context?: AdvisorContext
): AdvisorReply | null {
  const lower = rawQuery.toLowerCase();
  const budget = extractBudget(lower, displayCurrency);
  const industry = INDUSTRIES.find((ind) => ind.pattern.test(lower));
  const explicitType = detectProjectType(lower);
  const features = detectFeatures(lower);
  const size = detectSize(lower) ?? "small";
  const content = detectContent(lower) ?? "ready";
  const speed = detectSpeed(lower);
  const isAskingAboutPkr = /\b(pkr|rupees?|rs\.?|raast|jazzcash|easypaisa|sadapay|nayapay)\b/.test(
    lower
  );

  // If user is asking about PKR payment methods without a specific budget amount,
  // route to the dedicated currency/payment knowledge entry.
  if (isAskingAboutPkr && budget === null) return null;

  // Let dedicated COD / Pakistani gateway questions route to pakistan-cod-gateways
  if (
    budget === null &&
    /\b(do you support|support|accept|without stripe)\b/.test(lower) &&
    /\b(cod|cash on delivery|safepay|payfast)\b/.test(lower)
  ) {
    return null;
  }

  // Let native mobile app inquiries route to mobile-app (honest explanation of web apps vs iOS/Android)
  if (
    budget === null &&
    /\b(mobile app|android app|ios app|iphone app|phone app|flutter|playstore|app store)\b/.test(lower) &&
    !/\b(web app|webapp|website)\b/.test(lower)
  ) {
    return null;
  }

  const effectiveCurrency: CurrencyCode = budget ? budget.currency : displayCurrency;
  const currencySuffix = effectiveCurrency === "PKR" ? "&currency=PKR" : "";
  const isBuildOrPriceIntent =
    /\b(need|needed|want|wanted|require|required|build|make|create|start|launch|cost|price|how much|budget|quote|estimate|for my|for a|for our|looking for|enough|afford|banwani|bnwani|banegi|banana|banani|chahiye|chahye|kitne|kitna|kitni|rate|qeemat|kharcha)\b/.test(
      lower
    );
  const isOwnerIntro =
    /\b(i run|we run|we are|i own|we own|my own|our own)\b/.test(lower) &&
    !/\b(do you|can you|how|what|why|when|where|who|policy|refund|nda|invoice|revision)\b/.test(
      lower
    );

  // Case 1: User gave a budget number (USD or PKR)
  if (budget !== null) {
    const targetTypeId =
      explicitType ||
      industry?.suggestedType ||
      context?.lastType ||
      "website";
    const targetType = PROJECT_TYPES.find((t) => t.id === targetTypeId)!;
    const targetFeatures =
      features.length > 0
        ? features
        : !explicitType && !industry && context?.lastFeatures
          ? context.lastFeatures
          : [];
    const targetSize =
      detectSize(lower) ??
      (!explicitType && !industry && context?.lastSize ? context.lastSize : size);
    const targetContent =
      detectContent(lower) ??
      (!explicitType && !industry && context?.lastContent ? context.lastContent : content);
    const targetInput: EstimateInput = {
      typeId: targetTypeId,
      features: targetFeatures,
      sizeId: targetSize,
      contentId: targetContent,
      speedId: speed,
    };
    const { estimate, localized, card } = buildEstimateCard(targetInput, effectiveCurrency);
    const budgetLabel = formatAmount(budget.amount, effectiveCurrency);
    const starterEstimate = getLocalizedEstimate(
      calculateEstimate({
        typeId: "website",
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      }),
      effectiveCurrency
    );
    const starterMilestones = buildDisplayMilestones(
      starterEstimate.startingTotal,
      effectiveCurrency
    );
    const subject = industry
      ? `${withArticle(industry.label)} ${targetType.label.toLowerCase()}`
      : withArticle(targetType.label);

    const isBelowStarter =
      effectiveCurrency === "PKR"
        ? budget.amount < starterEstimate.startingTotal
        : budget.usd < 60;

    if (isBelowStarter) {
      return {
        id: `budget-low-${effectiveCurrency}-${budget.amount}`,
        title: `Working With a ${budgetLabel} Budget`,
        response: `Our smallest introductory package is the Starter Website at ${formatAmount(
          starterEstimate.startingTotal,
          effectiveCurrency
        )} (split as ${formatAmount(
          starterMilestones[0].amount,
          effectiveCurrency
        )} kickoff, ${formatAmount(
          starterMilestones[1].amount,
          effectiveCurrency
        )} preview, ${formatAmount(
          starterMilestones[2].amount,
          effectiveCurrency
        )} launch so you don't pay it all at once). Reach out on WhatsApp or Contact and tell us what you need — we'll be honest about what we can do for you.`,
        suggestions: [
          "What's in the $60 pack?",
          "Can I pay in PKR or USD?",
          "How do payments work?",
        ],
        showMilestoneCard: true,
        plannerType: "website",
        plannerUrl: `/plan?type=website${currencySuffix}`,
        showContactCTA: true,
        currency: effectiveCurrency,
        contextPatch: { lastType: "website" },
      };
    }

    const meetsTarget =
      effectiveCurrency === "PKR"
        ? budget.amount >= localized.startingTotal
        : budget.usd >= estimate.min;

    if (meetsTarget) {
      const leftover =
        effectiveCurrency === "PKR"
          ? budget.amount - localized.startingTotal
          : budget.usd - estimate.min;
      const leftoverThreshold = effectiveCurrency === "PKR" ? 5000 : 30;
      const bullets: string[] = [];
      if (leftover >= leftoverThreshold) {
        const extraSuggestions = FEATURE_OPTIONS.filter(
          (f) => !targetFeatures.includes(f.id) && !f.includedIn?.includes(targetTypeId)
        )
          .slice(0, 2)
          .map((f) => f.shortLabel.toLowerCase())
          .join(" or ");
        bullets.push(
          `Leaves ~${formatAmount(leftover, effectiveCurrency)} buffer for extra pages${extraSuggestions ? `, ${extraSuggestions}` : ""}, or copy polish`
        );
      }
      return {
        id: `budget-fit-${targetTypeId}-${effectiveCurrency}-${budget.amount}`,
        title: `Great Fit for ${budgetLabel}`,
        response: `For ${subject} on a ${budgetLabel} budget, our ${targetType.label} fits comfortably at ${card.rangeLabel} (${estimate.timeline}):`,
        bullets: bullets.length > 0 ? bullets : undefined,
        estimateCard: card,
        suggestions: [
          targetFeatures.includes("cms") ? "Add SEO & analytics" : "What if I add a blog?",
          "How long will it take?",
          "Can I pay in PKR or USD?",
        ],
        projectCards: resolveProjectCards([
          industry?.projectSlug || estimate.recommendedProjectSlug,
        ]),
        plannerType: targetTypeId,
        plannerUrl: card.customizeUrl,
        showContactCTA: true,
        currency: effectiveCurrency,
        contextPatch: {
          lastType: targetTypeId,
          lastFeatures: targetFeatures,
          lastSize: targetSize,
          lastContent: targetContent,
          lastSpeed: speed,
          lastIndustryLabel: industry?.label,
          lastIndustrySlug: industry?.projectSlug,
        },
      };
    }

    // Budget covers starter site but is below requested larger package
    const phase1Leftover =
      effectiveCurrency === "PKR"
        ? budget.amount - starterEstimate.startingTotal
        : budget.usd - 60;
    const extraThreshold = effectiveCurrency === "PKR" ? 14000 : 50;
    const phase1Card = buildEstimateCard(
      {
        typeId: "website",
        features: [],
        sizeId: "small",
        contentId: "ready",
        speedId: "standard",
      },
      effectiveCurrency
    ).card;
    return {
      id: `budget-gap-${targetTypeId}-${effectiveCurrency}-${budget.amount}`,
      title: `Smartest Way to Spend ${budgetLabel}`,
      response: `${withArticle(targetType.label).replace(/^\w/, (c) => c.toUpperCase())}${
        targetFeatures.length > 0 ? " with those extras" : ""
      } starts at ${formatAmount(
        localized.startingTotal,
        effectiveCurrency
      )} (${estimate.timeline}). With ${budgetLabel}, the smartest phase-1 plan is launching a ${formatAmount(
        starterEstimate.startingTotal,
        effectiveCurrency
      )} Starter Website first${
        industry ? ` for your ${industry.label}` : ""
      } to collect leads or WhatsApp orders, then upgrading later without rebuilding.`,
      bullets: [
        ...(phase1Leftover > 0
          ? [
              `Leaves ~${formatAmount(phase1Leftover, effectiveCurrency)} for ${
                phase1Leftover >= extraThreshold
                  ? "extra pages or a blog/SEO add-on"
                  : `your domain (~${formatPrice(12, effectiveCurrency)}/yr) or content polish`
              }`,
            ]
          : []),
        `Phase 2 later: add ${
          targetTypeId === "ecommerce" ? "full cart, COD & checkout" : "advanced features"
        } on the same clean codebase`,
      ],
      estimateCard: phase1Card,
      suggestions: [
        "What's in the $60 pack?",
        "Can I upgrade later?",
        "Can I pay in PKR or USD?",
      ],
      projectCards: industry?.projectSlug
        ? resolveProjectCards([industry.projectSlug])
        : undefined,
      plannerType: "website",
      plannerUrl: phase1Card.customizeUrl,
      showContactCTA: true,
      currency: effectiveCurrency,
      contextPatch: {
        lastType: "website",
        lastFeatures: [],
        lastSize: "small",
        lastContent: "ready",
        lastSpeed: "standard",
        lastIndustryLabel: industry?.label,
        lastIndustrySlug: industry?.projectSlug,
      },
    };
  }

  // Case 2: User named a specific industry + build/price intent (or introduced their business)
  if (
    industry &&
    (isBuildOrPriceIntent || isOwnerIntro) &&
    !/^(tell me about|show me)\b/.test(lower)
  ) {
    const prefersStore =
      explicitType === "website" &&
      industry.suggestedType === "ecommerce" &&
      /\b(shop|sell|selling|products?|items?|catalog|catalogue|orders?)\b/.test(lower);
    const targetTypeId = prefersStore
      ? "ecommerce"
      : explicitType || industry.suggestedType || "website";
    const input: EstimateInput = {
      typeId: targetTypeId,
      features,
      sizeId: size,
      contentId: content,
      speedId: speed,
    };
    const { estimate, card } = buildEstimateCard(input, effectiveCurrency);

    return {
      id: `industry-${industry.label}-${targetTypeId}`,
      title: `Recommended for ${industry.label.replace(/^\w/, (c) => c.toUpperCase())}`,
      response: `We'd love to build ${withArticle(estimate.type.label)} for your ${industry.label} business. Here's a realistic starting estimate (${estimate.timeline}) — ask me to add features or adjust pages anytime:`,
      estimateCard: card,
      suggestions: [
        features.includes("cms") ? "Add SEO & analytics" : "What if I add a blog?",
        "How long will it take?",
        "Can I pay in PKR or USD?",
      ],
      projectCards: resolveProjectCards([
        industry.projectSlug || estimate.recommendedProjectSlug,
      ]),
      plannerType: targetTypeId,
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency: effectiveCurrency,
      contextPatch: {
        lastType: targetTypeId,
        lastFeatures: features,
        lastSize: size,
        lastContent: content,
        lastSpeed: speed,
        lastIndustryLabel: industry.label,
        lastIndustrySlug: industry.projectSlug,
      },
    };
  }

  // Case 3: User combined a project type with specific features, size, or rush
  const hasScopeModifiers =
    features.length > 0 || detectSize(lower) !== null || detectContent(lower) !== null || speed === "rush";
  if (explicitType && hasScopeModifiers && isBuildOrPriceIntent) {
    const input: EstimateInput = {
      typeId: explicitType,
      features,
      sizeId: size,
      contentId: content,
      speedId: speed,
    };
    const { estimate, card } = buildEstimateCard(input, effectiveCurrency);

    return {
      id: `combo-${explicitType}-${features.join("-")}-${size}`,
      title: `Quick Estimate: ${estimate.type.label}`,
      response: `Here's a realistic starting estimate for ${withArticle(estimate.type.label)} with your selected scope (${estimate.timeline}):`,
      estimateCard: card,
      suggestions: [
        "How much upfront?",
        "Can I pay in PKR or USD?",
        "Do I pay for domain & hosting?",
      ],
      projectCards: resolveProjectCards([estimate.recommendedProjectSlug]),
      plannerType: explicitType,
      plannerUrl: card.customizeUrl,
      showContactCTA: true,
      currency: effectiveCurrency,
      contextPatch: {
        lastType: explicitType,
        lastFeatures: features,
        lastSize: size,
        lastContent: content,
        lastSpeed: speed,
      },
    };
  }

  return null;
}

function scoreEntry(entry: KnowledgeEntry, rawLower: string, tokens: string[]): number {
  let score = 0;

  for (const phrase of entry.phrases) {
    if (rawLower.includes(phrase)) {
      score += 6;
    }
  }

  const contentTokens = tokens.filter((t) => !STOP_WORDS.has(t));
  const keywordSet = new Set(entry.keywords);
  let matchedKeywords = 0;

  for (const tok of contentTokens) {
    if (keywordSet.has(tok)) {
      matchedKeywords += 1;
      score += tok.length >= 6 ? 3.2 : 2.4;
    } else if (tok.length >= 4) {
      for (const kw of entry.keywords) {
        if (kw.length >= 5 && (kw.startsWith(tok) || tok.startsWith(kw))) {
          score += 1.2;
          break;
        }
      }
    }
  }

  if (matchedKeywords >= 2) {
    score += matchedKeywords * 0.8;
  }

  if (rawLower === entry.questionLabel.toLowerCase() || rawLower === entry.title.toLowerCase()) {
    score += 20;
  }

  return score;
}

function findBestMatches(segment: string): Array<{ entry: KnowledgeEntry; score: number }> {
  const lower = segment.trim().toLowerCase();
  if (!lower) return [];

  const tokens = tokenize(lower);
  const scoreMap = new Map<string, { entry: KnowledgeEntry; score: number }>();

  for (const entry of KNOWLEDGE_BASE) {
    const s = scoreEntry(entry, lower, tokens);
    if (s > 0) {
      scoreMap.set(entry.id, { entry, score: s });
    }
  }

  // Add Fuse.js fuzzy boost for typos
  const fuzzyQuery = tokens.filter((t) => !STOP_WORDS.has(t)).join(" ") || lower;
  const fuseResults = fuse.search(fuzzyQuery).slice(0, 4);
  for (const res of fuseResults) {
    const confidence = 1 - (res.score ?? 1);
    if (confidence >= 0.62) {
      const existing = scoreMap.get(res.item.id);
      const boost = confidence * 3.2;
      if (existing) {
        existing.score += boost;
      } else {
        scoreMap.set(res.item.id, { entry: res.item, score: boost });
      }
    }
  }

  return Array.from(scoreMap.values()).sort((a, b) => b.score - a.score);
}

export function getQuickSuggestions(
  query: string,
  currency: CurrencyCode = "USD"
): Array<{ id: string; label: string; rawLabel: string; category: string }> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const { corrected } = correctQueryTypos(trimmed);
  const lower = corrected.toLowerCase();
  const matches = findBestMatches(lower)
    .filter((m) => m.score >= 1.8)
    .slice(0, 3);
  return matches.map((m) => ({
    id: m.entry.id,
    rawLabel: m.entry.questionLabel,
    label: localizeUsdText(m.entry.questionLabel, currency),
    category: m.entry.category,
  }));
}

function tryBuildClarifyingReply(
  lower: string,
  currency: CurrencyCode
): AdvisorReply | null {
  const words = lower.replace(/[^a-z0-9\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0 || words.length > 7) return null;

  // Vague broad project request -> ask 1 clarifying goal question
  if (
    /^(?:i |we |mujhe )?(?:need|want|looking for|help me|start|build|make|create|how much(?: for| is)?|cost of|price of|chahiye|not sure|where do i)?\s*(?:a |an |to build |to start |to make |to create |some |what i )?(?:something|project|a project|online business|start online|website project|kaam|kaam karwana hai|help|start|need|business|digital)[?!.,\s]*$/.test(
      lower
    ) ||
    /^(help me|where do i start|not sure what i need|mujhe kaam karwana hai|how much for a project)[?!.,\s]*$/.test(
      lower
    )
  ) {
    return {
      id: "clarify-goal",
      title: "What Would You Like to Build?",
      response:
        "One quick question so I can give you an accurate estimate — which of these is closest to your main goal? (Or reply with your business type and rough budget.)",
      suggestions: [
        "Starter business website ($60)",
        "Online store with COD ($250)",
        "Custom portal or booking ($400)",
        "Startup MVP / web app ($550)",
      ],
      isClarifying: true,
      currency,
    };
  }

  // Broad "I need a website" (no industry, size, feature, or budget) -> ask rough page count
  if (
    /^(?:i |we |mujhe )?(?:need|want|looking for|require|build|make|create)?\s*(?:a |an |ek |aik |my )?(?:new )?(?:website|web site|site|business website)\s*(?:banwani hai|banwana hai|banani hai|chahiye|chahye|please|pls)?[?!.,\s]*$/.test(
      lower
    )
  ) {
    return {
      id: "clarify-size",
      title: "Roughly How Many Pages Do You Need?",
      response:
        "Great — to show you a realistic starting estimate, roughly how many pages or sections do you want at launch?",
      suggestions: [
        "1–4 pages (Starter)",
        "5–8 pages",
        "9+ pages",
        "Starter website vs online store",
      ],
      isClarifying: true,
      currency,
      contextPatch: {
        lastType: "website",
        lastFeatures: [],
        lastSize: "small",
        lastContent: "ready",
        lastSpeed: "standard",
      },
    };
  }

  return null;
}

function tryBuildGoalChipReply(
  lower: string,
  currency: CurrencyCode
): AdvisorReply | null {
  const goalMap: Array<{ match: RegExp; input: EstimateInput }> = [
    {
      match: /^starter business website/,
      input: { typeId: "website", features: [], sizeId: "small", contentId: "ready", speedId: "standard" },
    },
    {
      match: /^online store with cod/,
      input: { typeId: "ecommerce", features: [], sizeId: "small", contentId: "ready", speedId: "standard" },
    },
    {
      match: /^custom portal or booking/,
      input: { typeId: "custom", features: [], sizeId: "small", contentId: "ready", speedId: "standard" },
    },
    {
      match: /^startup mvp \/ web app/,
      input: { typeId: "mvp", features: [], sizeId: "small", contentId: "ready", speedId: "standard" },
    },
  ];
  const found = goalMap.find((g) => g.match.test(lower));
  if (!found) return null;
  const { estimate, card } = buildEstimateCard(found.input, currency);
  return {
    id: `combo-${found.input.typeId}-core-small`,
    title: `Quick Estimate: ${estimate.type.label}`,
    response: `Here's a realistic starting estimate for ${withArticle(estimate.type.label)} (${estimate.timeline}) — you can ask me to add features, change page count, or check a deadline anytime:`,
    estimateCard: card,
    projectCards: resolveProjectCards([estimate.recommendedProjectSlug]),
    suggestions: [
      "What if I add a blog?",
      "5–8 pages",
      "How much upfront?",
    ],
    plannerType: found.input.typeId,
    plannerUrl: card.customizeUrl,
    showContactCTA: true,
    currency,
    contextPatch: {
      lastType: found.input.typeId,
      lastFeatures: [],
      lastSize: "small",
      lastContent: "ready",
      lastSpeed: "standard",
    },
  };
}

export function processQuery(
  query: string,
  currency: CurrencyCode = "USD",
  context?: AdvisorContext,
  lang: AdvisorLang = "en"
): AdvisorReply {
  const rawTrimmed = query.trim();
  const { corrected, replacements } = correctQueryTypos(rawTrimmed);
  const trimmed = corrected;
  const rawLower = rawTrimmed.toLowerCase();
  const lower = trimmed.toLowerCase();
  const tokens = tokenize(lower);
  const currencySuffix = currency === "PKR" ? "?currency=PKR" : "";
  const sampleBudget =
    currency === "PKR"
      ? "bakery website, budget Rs. 25,000"
      : "bakery website, budget $100";

  const prevSnap = snapshotScope(context);
  const finalize = (reply: AdvisorReply): AdvisorReply => {
    let out: AdvisorReply = { ...reply, currency: reply.currency ?? currency, lang };
    if (
      out.contextPatch?.lastType &&
      out.id !== "followup-undo" &&
      prevSnap &&
      !scopesEqual(prevSnap, out.contextPatch)
    ) {
      out = {
        ...out,
        contextPatch: {
          ...out.contextPatch,
          previousScope: prevSnap,
        },
      };
    }
    if (replacements.length > 0 && !out.isFallback && !out.didYouMean) {
      out = {
        ...out,
        didYouMean: replacements.map((r) => `${r.from} → ${r.to}`).join(", "),
      };
    }
    if (lang === "ur") {
      out = localizeReplyToRomanUrdu(out, out.currency || currency);
    }
    return out;
  };

  if (!rawTrimmed) {
    return finalize({
      id: "empty",
      title: "How can I help?",
      response: `Tell me what you want to build, or ask about our ${formatPrice(
        60,
        currency
      )} starter pack, timelines, payments, or past work.`,
      suggestions: [
        "What's included in the $60 pack?",
        "What are your prices?",
        "Show me your past work",
      ],
    });
  }

  // 1. Short greeting
  const isPureGreeting =
    tokens.length <= 4 &&
    /^(hello|morning|evening|afternoon|yo|sup|howdy|good|there|daurix|sir|bro|friend|team|anyone|alikum|alaikum|o|u)+$/.test(
      tokens.join("")
    ) &&
    tokens.some((t) => ["hello", "morning", "evening", "afternoon", "yo", "sup"].includes(t));

  if (
    isPureGreeting ||
    /^(good (morning|afternoon|evening)|ass?alam\s*[- ]?[ou]?\s*[- ]?ala?ikum|salam|salaam|aoa|ws)[!.,\s]*$/i.test(
      rawLower
    )
  ) {
    return finalize({
      id: "greeting",
      title: "Welcome to Daurix Solutions",
      response: `Hi there! Ask me anything about pricing, timelines, COD/payments, or our work — or tell me what you're planning (for example: "I need a ${sampleBudget}"). You can also tap Help Me Pick above for a 3-tap recommendation.`,
      suggestions: [
        "What are your prices?",
        "What's included in the $60 pack?",
        "Can I pay in PKR or USD?",
        "Show me your past work",
      ],
    });
  }

  // 2. Short thanks / goodbye
  if (
    tokens.length <= 5 &&
    tokens.some((t) =>
      ["thanks", "thank", "bye", "goodbye", "awesome", "great", "helpful", "perfect", "cool"].includes(t)
    ) &&
    !tokens.some((t) =>
      ["price", "cost", "website", "store", "mvp", "timeline", "payment", "domain", "hosting"].includes(t)
    )
  ) {
    return finalize({
      id: "thanks",
      title: "Glad to Help",
      response:
        "You're very welcome! Whenever you're ready, try our Budget Planner for an itemized estimate or send us a quick message and we'll reply within one business day.",
      suggestions: ["What are your prices?", "Show me your past work"],
      plannerUrl: `/plan${currencySuffix}`,
      showContactCTA: true,
    });
  }

  // 3. Exact question-label match (e.g. clicking a chip or topic)
  const exactEntry = KNOWLEDGE_BASE.find(
    (e) =>
      e.questionLabel.toLowerCase() === rawLower ||
      e.title.toLowerCase() === rawLower ||
      localizeUsdText(e.questionLabel, currency).toLowerCase() === rawLower ||
      localizeUsdText(e.title, currency).toLowerCase() === rawLower
  );
  if (exactEntry) {
    return finalize(entryToReply(exactEntry, currency));
  }

  // 3b. Clarifying goal-picker chips
  const goalChipReply = tryBuildGoalChipReply(rawLower, currency);
  if (goalChipReply) {
    return finalize(goalChipReply);
  }

  // 3c. Page-aware "Build a ... like [Portfolio Project]" shortcuts
  const portfolioLikeReply = tryBuildPortfolioLikeReply(lower, currency);
  if (portfolioLikeReply) {
    return finalize(portfolioLikeReply);
  }

  // 4. Contextual follow-ups against the active scope (undo, compare with starter, multi-change, upfront, timeline)
  const isDynamicCompare =
    Boolean(context?.lastType) &&
    /\bcompare(?: this| it)? (?:with|to|against)\b/.test(lower) &&
    !/\b(shopify|wordpress|wix|fiverr|daraz|instagram)\b/.test(lower);
  if (isDynamicCompare) {
    const dynCompare = tryBuildFollowUpReply(lower, currency, context);
    if (dynCompare) return finalize(dynCompare);
  }

  // 5. Side-by-side comparison queries (e.g. "Shopify vs custom", "Wix vs Daurix", "website vs store")
  const comparisonReply = tryBuildComparisonReply(lower, currency);
  if (comparisonReply) {
    return finalize(comparisonReply);
  }

  // 6. Contextual follow-ups against active scope
  const followUpReply = tryBuildFollowUpReply(lower, currency, context);
  if (followUpReply) {
    return finalize(followUpReply);
  }

  // 6b. Target deadline checks (e.g. "ready in 10 days", "within 2 weeks")
  const deadlineReply = tryBuildDeadlineReply(lower, currency, context);
  if (deadlineReply) {
    return finalize(deadlineReply);
  }

  // 7. Custom scenario detection (budget number, industry + build, type + features/size/rush)
  const customReply = tryBuildCustomScenarioReply(trimmed, currency, context);
  if (customReply) {
    return finalize(customReply);
  }

  // 7b. Clarifying question on broad/vague project requests ("I need a website", "how much for a project?")
  const clarifyingReply = tryBuildClarifyingReply(lower, currency);
  if (clarifyingReply) {
    return finalize(clarifyingReply);
  }

  // 8. Two-part question detection (e.g. "How much is a store and how long does it take?")
  const rawParts = trimmed
    .split(/\s*(?:\?|\band\b|\balso\b|\bplus\b|&)\s*/i)
    .map((p) => p.trim())
    .filter((p) => p.split(/\s+/).length >= 2);

  if (rawParts.length >= 2) {
    const first = findBestMatches(rawParts[0])[0];
    const second = findBestMatches(rawParts.slice(1).join(" "))[0];

    if (
      first &&
      second &&
      first.entry.id !== second.entry.id &&
      first.score >= 3.2 &&
      second.score >= 3.2
    ) {
      const formatBrief = (entry: KnowledgeEntry) => {
        const cleanIntro = entry.response.trim();
        const title = localizeUsdText(entry.title, currency);
        if (cleanIntro.endsWith(":") && entry.bullets && entry.bullets.length > 0) {
          return `${title}: ${localizeUsdText(entry.bullets.slice(0, 3).join("; "), currency)}.`;
        }
        if (cleanIntro.endsWith(":") && entry.showPricingCard) {
          return `${title}: Starter Websites from ${formatPrice(
            60,
            currency
          )}, Online Stores from ${formatPrice(250, currency)}, Custom Portals from ${formatPrice(
            400,
            currency
          )}, and Startup MVPs from ${formatPrice(550, currency)}.`;
        }
        return `${title}: ${localizeUsdText(cleanIntro.replace(/:$/, "."), currency)}`;
      };
      const combinedBullets = [
        formatBrief(first.entry),
        formatBrief(second.entry),
      ];
      const slugs = Array.from(
        new Set([
          ...(first.entry.projectSlugs || []),
          ...(second.entry.projectSlugs || []),
        ])
      ).slice(0, 2);
      const suggestions = Array.from(
        new Set([...first.entry.suggestions, ...second.entry.suggestions])
      ).slice(0, 3);
      const plannerType = first.entry.plannerType || second.entry.plannerType;

      return finalize({
        id: `multi-${first.entry.id}-${second.entry.id}`,
        title: `${localizeUsdText(first.entry.title, currency)} · ${localizeUsdText(second.entry.title, currency)}`,
        response: "Here's the quick answer to both of your questions:",
        bullets: combinedBullets,
        suggestions,
        projectCards: resolveProjectCards(slugs),
        showPricingCard:
          first.entry.showPricingCard || second.entry.showPricingCard,
        showMilestoneCard:
          first.entry.showMilestoneCard || second.entry.showMilestoneCard,
        plannerType,
        plannerUrl: plannerType
          ? `/plan?type=${plannerType}${currency === "PKR" ? "&currency=PKR" : ""}`
          : undefined,
        showContactCTA: first.entry.showContactCTA || second.entry.showContactCTA,
      });
    }
  }

  // 9. Standard scored lookup (on typo-corrected query)
  const matches = findBestMatches(trimmed);
  const top = matches[0];

  if (top && top.score >= 2.2) {
    const reply = entryToReply(top.entry, currency);
    const runnerUp = matches[1];
    if (
      runnerUp &&
      runnerUp.score >= top.score * 0.7 &&
      !reply.suggestions.includes(runnerUp.entry.questionLabel)
    ) {
      reply.suggestions = [
        runnerUp.entry.questionLabel,
        ...reply.suggestions.slice(0, 2),
      ];
    }
    return finalize(reply);
  }

  // 10. Helpful fallback (with near-miss "Did you mean?" hint)
  const fallbackSuggestions =
    matches.length > 0
      ? matches.slice(0, 3).map((m) => m.entry.questionLabel)
      : [
          "What are your prices?",
          "What's included in the $60 pack?",
          "How do I contact you?",
        ];

  return finalize({
    id: "fallback",
    title: "Let's Answer This Personally",
    response:
      "I don't want to guess on that specific question. Tap the button below to send your exact message straight to our team — we'll reply personally within one business day, or try one of the related topics here.",
    didYouMean:
      top && top.score >= 1.1 ? localizeUsdText(top.entry.questionLabel, currency) : undefined,
    suggestions: fallbackSuggestions,
    showContactCTA: true,
    isFallback: true,
    directQuestion: rawTrimmed,
  });
}

export interface GuidedInput {
  goal: ProjectTypeId;
  features: FeatureId[];
  sizeId?: SizeId;
  speed: SpeedId;
}

export function buildGuidedRecommendation(
  input: GuidedInput,
  currency: CurrencyCode = "USD",
  lang: AdvisorLang = "en"
): AdvisorReply {
  const estimateInput: EstimateInput = {
    typeId: input.goal,
    features: Array.from(new Set(input.features)),
    sizeId: input.sizeId || "small",
    contentId: "ready",
    speedId: input.speed,
  };
  const { estimate, card } = buildEstimateCard(estimateInput, currency);

  const reply: AdvisorReply = {
    id: `guided-${input.goal}-${estimateInput.features.join("-") || "core"}-${estimateInput.sizeId}-${input.speed}`,
    title: `Recommended: ${estimate.type.label}`,
    response: `Based on your picks, here's the best starting match (${estimate.timeline}) — includes mobile-first design, basic SEO & 100% code ownership:`,
    estimateCard: card,
    suggestions: [
      "Can I pay in PKR or USD?",
      "Do I pay for domain & hosting?",
      "How many revisions are included?",
    ],
    projectCards: resolveProjectCards([estimate.recommendedProjectSlug]),
    plannerType: input.goal,
    plannerUrl: card.customizeUrl,
    showContactCTA: true,
    currency,
    lang,
    contextPatch: {
      lastType: input.goal,
      lastFeatures: estimateInput.features,
      lastSize: estimateInput.sizeId,
      lastContent: "ready",
      lastSpeed: input.speed,
    },
  };

  return lang === "ur" ? localizeReplyToRomanUrdu(reply, currency) : reply;
}
