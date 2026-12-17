import { formatPrice, localizeUsdText, type CurrencyCode } from "@/lib/currency";
import type { AdvisorReply } from "./engine";

export type AdvisorLang = "en" | "ur";

const URDU_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

const UR_PHRASE_RE =
  /\b(ass?alam\s*[- ]?[ou]?\s*[- ]?ala?ikum|walaikum|pasand na|kitne din|kitne paise|kitna kharcha|kitne ki|kitne ka|kab tak|kya guarantee|kaam karwana|baad mein|shuru mein|pehli dafa|advance wapis|mahana kharcha|sasta package|koi charge|bata do|bata den|kitna time|kitna waqt)\b/;

const UR_STRONG_WORDS = new Set([
  "mujhe", "mjhe", "mujy", "mujh", "mujko", "mujhko", "humko", "humein", "humen",
  "hamen", "hamain", "hamara", "hamari", "hamare", "aapka", "aapki", "aapke",
  "apna", "apni", "apne", "tumhara", "kitna", "kitne", "kitni", "kitny", "kaisa",
  "kaise", "kaisi", "kesa", "kese", "kesi", "kesy", "kaisy", "kyun", "kyu",
  "kiyun", "kahan", "kidhar", "kisko", "konse", "konsa", "konsi", "chahiye",
  "chahie", "chaiye", "chahye", "chahun", "chahta", "chahti", "chahte", "banwana",
  "banwani", "banwane", "banwao", "banani", "karwana", "karwani", "karwane",
  "karwao", "karen", "karenge", "karna", "karni", "karo", "kardo", "karwa",
  "banao", "batao", "batado", "batayen", "bataen", "bataiye", "dikhayen", "dikhao",
  "bhejen", "bhejo", "rakhen", "chalen", "chalega", "chalegi", "lagega", "lagenge",
  "lagi", "lagta", "lagti", "lagte", "milega", "milegi", "milenge", "milti",
  "milta", "hoga", "hogi", "honge", "hota", "hoti", "hote", "raha", "rahi", "rahe",
  "sakta", "sakti", "sakte", "paise", "paisy", "paisa", "qeemat", "keemat", "kimat",
  "kharcha", "kharch", "raqam", "hisaab", "hisab", "andaza", "andazan", "sasta",
  "sasti", "saste", "mehnga", "mehngi", "mahana", "mahina", "mahine", "maheene",
  "hafta", "hafte", "hafton", "waqt", "samay", "zaroorat", "zaroori", "zarur",
  "maslan", "masla", "masle", "faraq", "farq", "khulasa", "bharosa", "wapis",
  "wapas", "pasand", "aaye", "aayega", "behtar", "behtareen", "achha", "accha",
  "acha", "achhi", "theek", "thik", "bilkul", "bohat", "bahut", "boht", "thora",
  "thori", "thore", "zyada", "ziyada", "sirf", "lekin", "magar", "agar", "taake",
  "kyunki", "kyunke", "pehle", "pehly", "pehli", "baad", "jaldi", "jald", "saath",
  "sath", "bina", "baghair", "bagair", "wala", "wali", "wale", "waly", "hatao",
  "hatado", "hata", "daalo", "dalo", "shamil", "shuru", "khatam", "nahi", "nahin",
  "nhi", "nai", "nahe", "kya", "aap", "bhai", "yaar", "janab", "shukriya",
  "meherbani", "dukan", "dukaan", "karobar", "kaam", "sawal", "jawab", "madad",
  "raabta", "rabta", "salam", "salaam", "aoa", "assalam", "asalam", "jazakallah",
  "inshallah", "mashallah", "hazaar", "hazar", "lakh", "laakh", "crore", "rupai",
  "rupay", "rupaye", "tajarba", "tabdeel", "muqabla", "dost", "ghar", "shehar",
  "chhota", "chota", "bara", "bari", "bade", "naya", "nayi", "naye", "purana",
  "purani", "purane", "poora", "poori", "poore", "seedha", "saaf", "aasan", "asan",
  "mushkil", "lazmi", "fori", "fawran", "mukammal", "alag", "dono", "sab", "koi",
  "kuch", "khuch", "yeh", "woh", "unke", "unka", "unki", "iske", "iska", "iski",
  "uske", "uska", "uski", "mera", "meri", "mere", "hum", "haan", "han", "ji",
]);

const UR_LIGHT_WORDS = new Set([
  "mein", "hain", "hai", "aur", "bhi", "aaj", "kal", "abhi", "aik", "ek", "din",
  "kam", "tak", "kab", "bas", "ko", "ke", "ki", "ka", "se", "pe", "na", "ya", "wo",
  "ye", "jo", "kiya", "kia", "de", "le", "rha", "rhi", "rhe", "hy", "hn", "kr",
  "ky", "sy", "ny", "py", "toh", "phir", "kar", "dekh", "dekhen", "pata", "baat",
  "waise", "chalo", "lag", "rakh",
]);

// Distinctly English function/verb words (excludes shared tech loanwords like
// website, store, budget, seo, blog, delivery, payment, domain, hosting, rush).
const EN_STRONG_WORDS = new Set([
  "what", "whats", "how", "much", "does", "will", "would", "could", "should",
  "can", "cannot", "cant", "dont", "please", "thank", "thanks", "hello", "hey",
  "need", "needed", "want", "looking", "build", "create", "make", "with",
  "without", "from", "for", "your", "you", "our", "their", "this", "that",
  "these", "those", "are", "was", "were", "been", "have", "has", "had", "where",
  "when", "which", "who", "why", "about", "price", "prices", "pricing", "cost",
  "costs", "show", "tell", "compare", "versus", "between", "difference",
  "included", "include", "includes", "support", "accept", "provide", "offer",
  "work", "works", "based", "globally", "ready", "within", "before", "after",
  "launch", "start", "starting", "upgrade", "later", "change", "instead", "give",
  "sign", "send", "delayed", "happen", "happens", "better", "cheaper", "faster",
  "different", "only", "also", "help", "pick", "question", "questions", "monthly",
  "charges", "hidden", "fees", "refund", "refunds", "cancel", "deliver",
  "urgently", "ownership", "revisions", "existing", "like", "similar", "explain",
  "actually", "switch", "there", "any", "do", "i", "im", "we", "my", "the", "and",
]);

export function detectInputLanguage(
  raw: string,
  fallback: AdvisorLang = "en"
): AdvisorLang {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (URDU_SCRIPT_RE.test(trimmed)) return "ur";

  const lower = trimmed.toLowerCase();
  if (UR_PHRASE_RE.test(lower)) return "ur";

  const words = lower
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^['-]+|['-]+$/g, "").replace(/'/g, ""))
    .filter(Boolean);

  if (words.length === 0) return fallback;

  let urStrong = 0;
  let urLight = 0;
  let enStrong = 0;

  for (const w of words) {
    if (UR_STRONG_WORDS.has(w)) urStrong += 1;
    else if (UR_LIGHT_WORDS.has(w)) urLight += 1;
    else if (EN_STRONG_WORDS.has(w)) enStrong += 1;
  }

  if (urStrong >= 1) return "ur";
  if (urLight >= 2 && urLight >= enStrong) return "ur";
  if (enStrong >= 1) return "en";
  return fallback;
}

export interface AdvisorUiCopy {
  subtitle: string;
  tabChat: string;
  tabGuide: string;
  tabTopics: string;
  scopeLabel: string;
  openProposal: string;
  undoLabel: string;
  clearScopeAria: string;
  placeholderDefault: string;
  placeholderFollowUp: string;
  checking: string;
  didYouMeanPrefix: string;
  compareHeader: string;
  bottomLine: string;
  viewProposal: string;
  customize: string;
  copy: string;
  copied: string;
  copyBrief: string;
  contactForm: string;
  sendQuestion: string;
  sendToContact: string;
  startProject: string;
  openPlanner: string;
  replyLabel: string;
  topicSearchPlaceholder: string;
  noTopicMatch: (q: string) => string;
  askInChat: string;
  guideStepTitles: [string, string, string];
  guideStepSub: string;
  guideSkip: string;
  guideContinue: (count: number) => string;
  guideSizeLabel: string;
  guideSpeedLabel: string;
  guideSubmit: string;
  guideFooterNote: string;
  fullPlanner: string;
  back: string;
  inlineTitle: string;
  inlineBody: string;
  inlineAsk: string;
  inlineResume: string;
}

export function getAdvisorUiCopy(lang: AdvisorLang): AdvisorUiCopy {
  if (lang === "ur") {
    return {
      subtitle: "Qeemat, Scope aur FAQ Guide",
      tabChat: "Chat",
      tabGuide: "Madad Chahiye",
      tabTopics: "Topics",
      scopeLabel: "Scope:",
      openProposal: "Proposal Kholen →",
      undoLabel: "Undo",
      clearScopeAria: "Active scope hataen",
      placeholderDefault: "Sawal poochen ya apna project batayen...",
      placeholderFollowUp: "Agla sawal (maslan 'blog add karo', 'advance kitna?')",
      checking: "Details check ho rahi hain...",
      didYouMeanPrefix: "Kya aap ka matlab tha:",
      compareHeader: "Faraq",
      bottomLine: "Khulasa:",
      viewProposal: "Proposal Dekhen →",
      customize: "Tabdeel Karen",
      copy: "Copy",
      copied: "Copy ho gaya",
      copyBrief: "Brief copy",
      contactForm: "Contact form →",
      sendQuestion: "Sawal Daurix ko Bhejen",
      sendToContact: "Contact Form par Bhejen",
      startProject: "Project Shuru Karen",
      openPlanner: "Planner Kholen",
      replyLabel: "Jawab:",
      topicSearchPlaceholder: "Topic dhunden (Raast, COD, .pk, TCS, NDA)...",
      noTopicMatch: (q: string) => `"${q}" se milta koi topic nahi mila.`,
      askInChat: "Chat mein poochen",
      guideStepTitles: [
        "Aap ka main maqsad kya hai?",
        "Kon se extra features chahiye?",
        "Project ka size aur speed chunen",
      ],
      guideStepSub: "Jitne chahen select karen, ya sirf basic ke sath aage barhen.",
      guideSkip: "Skip — sirf essentials",
      guideContinue: (count: number) => `Aage barhen (${count} selected)`,
      guideSizeLabel: "01. Andazan size",
      guideSpeedLabel: "02. Delivery ki raftar",
      guideSubmit: "Mera Recommendation Dikhao",
      guideFooterNote: "3 aasan steps · Fori andaza",
      fullPlanner: "Poora Planner →",
      back: "Wapis",
      inlineTitle: "Quick Project Advisor",
      inlineBody:
        "Qeemat, timeline, COD/payments, ya packages ka muqabla poochen — ya 3-step guide istemal karen. USD aur PKR dono mein.",
      inlineAsk: "Sawal Poochen",
      inlineResume: "Chat Jari Rakhen",
    };
  }

  return {
    subtitle: "Pricing, Scope & FAQ Guide",
    tabChat: "Chat",
    tabGuide: "Help Me Pick",
    tabTopics: "Topics",
    scopeLabel: "Scope:",
    openProposal: "Open Proposal →",
    undoLabel: "Undo",
    clearScopeAria: "Clear remembered project scope",
    placeholderDefault: "Ask in English or Roman Urdu...",
    placeholderFollowUp: "Follow-up (e.g. 'add blog & SEO', 'ready in 10 days', 'undo')",
    checking: "Checking details...",
    didYouMeanPrefix: "Matched for:",
    compareHeader: "Compare",
    bottomLine: "Bottom line:",
    viewProposal: "View Proposal →",
    customize: "Customize",
    copy: "Copy",
    copied: "Copied",
    copyBrief: "Copy brief",
    contactForm: "Contact form →",
    sendQuestion: "Send Question to Daurix",
    sendToContact: "Send to Contact Form",
    startProject: "Start a Project",
    openPlanner: "Open Planner",
    replyLabel: "Reply:",
    topicSearchPlaceholder: "Search topics (e.g. Raast, COD, TCS, .pk, NDA)...",
    noTopicMatch: (q: string) => `No preset topic matched "${q}".`,
    askInChat: "Ask this in Chat",
    guideStepTitles: [
      "What is your main goal?",
      "Pick any add-ons you need",
      "Choose project size & speed",
    ],
    guideStepSub: "Select as many as you want, or continue with essentials only.",
    guideSkip: "Skip — essentials only",
    guideContinue: (count: number) => `Continue (${count} selected)`,
    guideSizeLabel: "01. Approximate size",
    guideSpeedLabel: "02. Delivery pace",
    guideSubmit: "Get My Recommendation",
    guideFooterNote: "3 quick steps · Instant quote",
    fullPlanner: "Full Planner →",
    back: "Back",
    inlineTitle: "Quick Project Advisor",
    inlineBody:
      "Ask in English or Roman Urdu about pricing, timelines, COD/payments, or compare packages side by side. Works in USD and PKR.",
    inlineAsk: "Ask a Question",
    inlineResume: "Resume Chat",
  };
}

export function getPageAwareGreeting(
  pathname: string | null,
  currency: CurrencyCode,
  lang: AdvisorLang
): { text: string; suggestions: string[] } {
  const path = (pathname || "/").toLowerCase();
  const sampleBudget = currency === "PKR" ? "Rs. 25,000" : "$100";

  if (path.includes("/portfolio/musarat-boutique")) {
    return {
      text:
        lang === "ur"
          ? "Aap Musarat Boutique dekh rahe hain — kya aap is tarah ka tez online store banwana chahte hain (COD, Safepay, ya Shopify ke sath)?"
          : "Viewing Musarat Boutique — looking to build a fast online store like this (with COD, Safepay, or Shopify)?",
      suggestions: [
        "Build a store like Musarat Boutique",
        "Estimate with COD & Safepay",
        "Shopify vs custom store",
        "How do TCS, Leopards, PostEx & Trax connect?",
      ],
    };
  }

  if (path.includes("/portfolio/fitneura")) {
    return {
      text:
        lang === "ur"
          ? "Aap FitNeura dekh rahe hain — kya aap ko koi calculator, booking tool, ya custom client portal banwana hai?"
          : "Viewing FitNeura — planning an interactive calculator, booking tool, or custom client portal?",
      suggestions: [
        "Build a calculator portal like FitNeura",
        "Do you build custom portals or booking tools?",
        "How long does a project take?",
        "How do payments work?",
      ],
    };
  }

  if (path.includes("/portfolio/byon-site")) {
    return {
      text:
        lang === "ur"
          ? "Aap Byon.site dekh rahe hain — kya aap koi custom web app, SaaS tool, ya Startup MVP plan kar rahe hain?"
          : "Viewing Byon.site — planning a custom web app, browser tool, or Startup MVP?",
      suggestions: [
        "Build a custom web app like Byon.site",
        "Business websites vs. Startup MVPs",
        "Do you provide an invoice or sign an NDA?",
        "How do payments work?",
      ],
    };
  }

  if (path.includes("/portfolio/aaleimran-welfare")) {
    return {
      text:
        lang === "ur"
          ? "Aap Aaleimran Organization dekh rahe hain — kya aap kisi NGO, trust, ya welfare site ke liye info chahte hain?"
          : "Viewing Aaleimran Organization — planning a transparent website or donation portal for an NGO, trust, or organization?",
      suggestions: [
        "Build a donation portal like Aaleimran",
        "What are your prices?",
        "Can I pay in PKR or USD?",
        "Are there any monthly charges or hidden fees?",
      ],
    };
  }

  if (path.includes("/portfolio/daurix-skills")) {
    return {
      text:
        lang === "ur"
          ? "Aap Daurix Skills dekh rahe hain — kya aap koi academy, course portal, ya AI assessment platform banana chahte hain?"
          : "Viewing Daurix Skills — planning an academy, course portal, or AI-powered web platform?",
      suggestions: [
        "Build an academy portal like Daurix Skills",
        "Can you add AI features?",
        "How do payments work?",
        "Do you provide an invoice or sign an NDA?",
      ],
    };
  }

  if (path.startsWith("/services")) {
    return {
      text:
        lang === "ur"
          ? "Assalam-o-Alaikum! Yahan aap packages ka muqabla kar sakte hain ya apna budget bata kar best option jan sakte hain."
          : "Hi — browsing services? Ask me to compare any two packages side by side, or share your budget and I'll recommend the best fit.",
      suggestions: [
        "Starter website vs online store",
        "What's included in the $60 pack?",
        "How are you different from Wix or cheap Fiverr gigs?",
        "WordPress vs custom website",
      ],
    };
  }

  if (path.startsWith("/plan")) {
    return {
      text:
        lang === "ur"
          ? "Planner mein madad chahiye? Apna budget ya deadline batayen (maslan '2 hafte mein chahiye'), main fori guidance dunga."
          : "Need help picking options in the planner? Share your target budget or deadline (e.g. \"ready in 2 weeks\") and I'll guide you.",
      suggestions: [
        "Standard vs rush delivery",
        "Are there any monthly charges or hidden fees?",
        "Can I start with $60 and upgrade later?",
        "How do payments work?",
      ],
    };
  }

  if (path.startsWith("/about")) {
    return {
      text:
        lang === "ur"
          ? "Daurix Solutions ke baare mein koi bhi sawal poochen — process, NDA/invoice, Urdu communication, ya hamara pichla kaam."
          : "Have questions about how Daurix Solutions works? Ask about our process, written invoices/NDAs, support, or past builds.",
      suggestions: [
        "Why is the starter site $60?",
        "Do you provide an invoice or sign an NDA?",
        "Where are you based & do you work globally?",
        "Show me your past work",
      ],
    };
  }

  if (path.startsWith("/portfolio")) {
    return {
      text:
        lang === "ur"
          ? "Kisi bhi project ke baare mein poochen, ya apna business batayen taake main relevant misal aur andazan qeemat dikha sakun."
          : "Ask about any of our 5 live builds, or tell me your business type and I'll match a relevant example with an estimate.",
      suggestions: [
        "Show me Musarat Boutique",
        "Tell me about FitNeura",
        "Starter website vs online store",
        "What are your prices?",
      ],
    };
  }

  return {
    text:
      lang === "ur"
        ? `Assalam-o-Alaikum — main Daurix Project Advisor hoon. Qeemat, timeline, COD/payments, ya muqabla poochen, ya apna project batayen (maslan: "bakery website, budget ${sampleBudget}").`
        : currency === "PKR"
          ? `Hi — I'm the Daurix Project Advisor. Ask in English or Roman Urdu about pricing, timelines, COD/payments, or describe your project (e.g. "bakery website, budget ${sampleBudget}").`
          : `Hi — I'm the Daurix Project Advisor. Ask in English or Roman Urdu about pricing, timelines, payments, or describe your project (e.g. "bakery website, budget ${sampleBudget}").`,
    suggestions: [
      "What are your prices?",
      "What's included in the $60 pack?",
      "Starter website vs online store",
      "Show me your past work",
    ],
  };
}

const SUGGESTION_UR: Record<string, string> = {
  "What are your prices?": "Aap ke rates kya hain?",
  "What's included in the $60 pack?": "$60 pack mein kya shamil hai?",
  "What's in the $60 pack?": "$60 pack mein kya shamil hai?",
  "Why is the starter site $60?": "Starter site sirf $60 kyun?",
  "Why is it only $60?": "Starter site sirf $60 kyun?",
  "Starter website vs online store": "Starter website ya online store?",
  "Website vs online store": "Website ya online store?",
  "Show me your past work": "Pichla kaam dikhayen",
  "Show me your portfolio": "Portfolio dikhayen",
  "Can I pay in PKR or USD?": "Kya PKR ya USD mein payment hogi?",
  "How do payments work?": "Payment kaise hoti hai?",
  "How much upfront?": "Advance kitna dena hoga?",
  "How long will it take?": "Kitna waqt lagega?",
  "How long does a project take?": "Project mein kitna time lagta hai?",
  "Do you support COD, Safepay & PayFast?": "COD, Safepay aur PayFast milega?",
  "Tell me about online stores": "Online store ke baare mein batayen",
  "Can I use a .pk or .com.pk domain?": "Kya .pk domain lag sakta hai?",
  "Do I pay for domain & hosting?": "Domain aur hosting alag se?",
  "Do I own my code and website?": "Code ki malkiyat meri hogi?",
  "Do I own 100% of my website?": "Website ki malkiyat meri hogi?",
  "Do I own the code?": "Code mera hoga?",
  "Are there any monthly charges or hidden fees?": "Koi mahana fees hai?",
  "How many revisions are included?": "Kitni revisions milti hain?",
  "What about support after launch?": "Launch ke baad support?",
  "What about refunds or cancellations?": "Refund ya cancel policy?",
  "Do you provide an invoice or sign an NDA?": "Invoice aur NDA milega?",
  "Do you sign an NDA?": "Kya NDA sign karte hain?",
  "Can I start with $60 and upgrade later?": "$60 se shuru kar ke baad mein upgrade?",
  "Can I upgrade later?": "Kya baad mein upgrade ho sakta hai?",
  "What do you need from me to start?": "Shuru karne ke liye kya chahiye?",
  "What do you need from me?": "Mujhe kya dena hoga?",
  "What do I need to prepare before starting?": "Start se pehle kya tayyar rakhun?",
  "How do we work together?": "Kaam ka tareeqa kya hai?",
  "Do you offer rush delivery?": "Jaldi (rush) delivery milegi?",
  "Standard vs rush delivery": "Standard ya rush delivery?",
  "Shopify vs custom store": "Shopify ya custom store?",
  "WordPress vs custom website": "WordPress ya custom site?",
  "What if I make it rush?": "Agar rush karwaun to?",
  "Switch to standard speed": "Standard pace par wapis karen",
  "What if I add a blog?": "Agar blog add karun to?",
  "Add SEO & analytics": "SEO aur analytics add karen",
  "How do TCS, Leopards, PostEx & Trax connect?": "TCS, Leopards, PostEx kaise judenge?",
  "How are you different from Wix or cheap Fiverr gigs?": "Wix ya Fiverr se kya faraq hai?",
  "Why build my own store instead of Instagram or Daraz?": "Apna store ya Instagram/Daraz?",
  "Business websites vs. Startup MVPs": "Website ya Startup MVP?",
  "Where are you based & do you work globally?": "Aap kahan se hain?",
  "How do I contact you?": "Rabta kaise karun?",
  "Show me Musarat Boutique": "Musarat Boutique dikhayen",
  "Tell me about FitNeura": "FitNeura dikhayen",
  "Tell me about Byon.site": "Byon.site dikhayen",
  "Show me BYON Site": "Byon.site dikhayen",
  "Tell me about Aaleimran": "Aaleimran dikhayen",
  "Tell me about Daurix Skills": "Daurix Skills dikhayen",
  "Do you build custom portals or booking tools?": "Booking tool ya portal banate hain?",
  "Can you add AI features?": "AI features add ho sakte hain?",
  "What about SEO and Google ranking?": "SEO aur Google ranking?",
  "How do you handle SEO & speed?": "SEO aur speed kaisi hogi?",
  "What tech stack do you use?": "Kaun si technology use karte hain?",
  "Starter business website ($60)": "Starter website ($60)",
  "Online store with COD ($250)": "Online store COD ke sath ($250)",
  "Custom portal or booking ($400)": "Custom portal ya booking ($400)",
  "Startup MVP / web app ($550)": "Startup MVP / web app ($550)",
  "1–4 pages (Starter)": "1–4 pages (Starter)",
  "5–8 pages": "5–8 pages",
  "9+ pages": "9+ pages",
  "Undo last change": "Aakhri tabdeeli undo karen",
  "Compare with starter": "Starter se muqabla karen",
  "Build a store like Musarat Boutique": "Musarat Boutique jaisa store",
  "Estimate with COD & Safepay": "COD aur Safepay ke sath estimate",
  "Build a calculator portal like FitNeura": "FitNeura jaisa portal",
  "Build a custom web app like Byon.site": "Byon.site jaisi web app",
  "Build a donation portal like Aaleimran": "Aaleimran jaisi NGO site",
  "Build an academy portal like Daurix Skills": "Daurix Skills jaisa portal",
};

export function formatSuggestionLabel(
  raw: string,
  currency: CurrencyCode,
  lang: AdvisorLang
): string {
  const base = lang === "ur" ? SUGGESTION_UR[raw] || raw : raw;
  return localizeUsdText(base, currency);
}

const KB_ROMAN_URDU: Record<
  string,
  { title: string; response: string; bullets?: string[] }
> = {
  "pricing-overview": {
    title: "Shuruati Qeematein aur Packages",
    response:
      "Hamare packages seedhe aur saaf hain — koi chhupi hui ya mahana fees nahi. 40% shuru mein, 30% preview par, aur 30% launch par:",
  },
  "starter-60": {
    title: "Starter Website ($60)",
    response:
      "Hamara $60 Starter Website naye karobar ko jaldi aur professional tareeqe se online laane ke liye hai (1–2 hafte):",
    bullets: [
      "4 saaf, mobile-friendly pages ya sections",
      "Tez loading speed aur basic Google SEO setup",
      "Contact form seedha aap ke email inbox par",
      "2 revision rounds + 14 din free bug-fix support",
      "Domain/SSL setup aur 100% code malkiyat",
    ],
  },
  "why-60": {
    title: "Sirf $60 Kyun?",
    response:
      "Koi catch nahi hai — Daurix Solutions ka maqsad shuruati clients ka bharosa aur ache reviews kamana hai, zyada charge karna nahi. Hum seedha aap ke sath kaam karte hain is liye saaf custom code munasib rate par dete hain.",
  },
  ecommerce: {
    title: "Online Stores ($250 se shuru)",
    response:
      "Online Stores $250 se shuru hote hain aur aam tor par 2–4 hafton mein launch hote hain. Pakistani aur international dono checkouts support karte hain:",
    bullets: [
      "Product catalog, filters aur shopping cart",
      "COD, WhatsApp orders, Safepay, PayFast, ya Stripe/Shopify checkout",
      "Order aur inventory ki email notifications",
      "Mobile-first galleries aur tez page transitions",
    ],
  },
  "pakistan-cod-gateways": {
    title: "COD aur Pakistani Payment Gateways",
    response:
      "Ji bilkul! Kyunke Pakistan mein Stripe seedha available nahi hai, hum stores Pakistani customers ke hisaab se banate hain:",
    bullets: [
      "Cash on Delivery (COD) checkout (city, address aur phone ke sath)",
      "One-tap WhatsApp order summary jaldi confirmation ke liye",
      "Local cards aur wallets ke liye Safepay, PayFast, JazzCash/EasyPaisa",
      "International sales ke liye Stripe aur Shopify bhi laga sakte hain",
    ],
  },
  "websites-mvp": {
    title: "Business Websites banaam Startup MVPs",
    response:
      "Business Website aap ke brand aur inquiries ke liye hoti hai ($60 se). Startup MVP aik poori working software product hoti hai ($550 se) jis mein login, database aur dashboards shamil hote hain.",
  },
  "custom-tools": {
    title: "Custom Portals aur Tools ($400 se shuru)",
    response:
      "Custom portals $400 se shuru hote hain (3–5 hafte) — booking systems, client portals, calculators, ya office workflows ke liye:",
    bullets: [
      "Appointment aur booking flows",
      "Interactive calculators aur PDF reports",
      "Private client ya staff dashboards",
      "Database aur notifications ke sath secure setup",
    ],
  },
  "ai-tools": {
    title: "AI Assistants aur Automation",
    response:
      "Ji haan, hum AI Q&A helper, smart search, ya automated workflows add kar sakte hain (+$110 add-on se), safe server-side setup ke sath.",
  },
  redesign: {
    title: "Purani Website ka Redesign aur Fixes",
    response:
      "Bilkul! Agar aap ki maujooda site slow ya purani lagti hai (WordPress, PHP, ya custom), to hum usay tez aur modern Next.js layout mein rebuild kar sakte hain — aap ka domain aur content mehfooz rahega.",
  },
  "mobile-app": {
    title: "Mobile Apps banaam Web Apps",
    response:
      "Hum tez mobile-first websites aur web apps banate hain jo har iPhone aur Android browser par smoothly chalti hain — baghair app-store fees ya double kharche ke. Zyada tar startups pehle web app ya installable PWA launch karte hain.",
  },
  "payment-milestones": {
    title: "Payment ka Tareeqa (40 / 30 / 30)",
    response:
      "Hum 100% advance nahi lete. Payment 3 aasan hisson mein hoti hai taake aap har marhale par kaam dekh kar agla hissa den:",
    bullets: [
      "40% Kickoff — kaam shuru karne aur written scope confirm hone par",
      "30% Preview — jab aap live preview link apne phone par approve kar len",
      "30% Launch — final site live hone aur code handover se pehle",
    ],
  },
  "monthly-costs": {
    title: "Mahana Charges aur Baad ke Kharche",
    response:
      "Daurix launch ke baad $0/mahina charge karta hai — koi lazmi retainer nahi. Sirf optional third-party kharche seedha aap ke apne naam par rehte hain:",
    bullets: [
      "Hamari mahana fees: $0 (sirf tab pay karen jab baad mein naye updates karwayen)",
      "Domain renewal: .com taqreeban $10–$15/saal (ya .pk 2 saal ke liye PKNIC)",
      "Hosting: zyada tar starter sites ke liye $0/mahina free tier, heavy traffic par ~$10–$20/mahina",
    ],
  },
  "own-store-vs-daraz": {
    title: "Apna Store banaam Instagram ya Daraz",
    response:
      "Instagram aur Daraz customers laane ke liye ache hain, magar apna store aap ko 0% commission, 24/7 orders, aur mukammal brand control deta hai. Best tareeqa yeh hai ke Instagram se traffic apne store par bhejen.",
  },
  "currency-pkr": {
    title: "PKR aur USD Payments",
    response:
      "Ji haan, aap PKR ya USD dono mein pay kar sakte hain. Quote aap ki chosen currency mein lock hoti hai:",
    bullets: [
      "Pakistan (PKR): Bank Transfer / Raast, SadaPay / NayaPay, JazzCash / EasyPaisa",
      "International (USD): International Bank Transfer ya USD Invoice",
      "Account details quote confirm hone par privately share ki jati hain",
    ],
  },
  "upgrade-later": {
    title: "$60 se Shuru Karen, Baad Mein Upgrade",
    response:
      "Ji bilkul! Aap aaj Starter Website ($60) se online aa sakte hain aur jab karobar barhe to usi clean code par store, blog, login, ya naye pages add karwa sakte hain.",
  },
  timeline: {
    title: "Aam Delivery Timelines",
    response: "Content milne ke baad aam delivery waqt yeh hota hai:",
    bullets: [
      "Starter Website ($60): 1–2 hafte",
      "Online Store ($250): 2–4 hafte",
      "Custom Portal / Tool ($400): 3–5 hafte",
      "Startup MVP ($550): 3–6 hafte",
    ],
  },
  "rush-delivery": {
    title: "Jaldi (Priority Rush) Delivery",
    response:
      "Ji haan, agar aap ki fixed launch date hai to Priority Rush (~25% tez) available hai (+25%, kam az kam $30). Is ke liye logo aur text pehle din tayyar hona behtar hota hai.",
  },
  "process-steps": {
    title: "Hamare Kaam ka Tareeqa",
    response:
      "Hum seedhe aur transparent steps follow karte hain: pehle written scope aur 40% kickoff, phir live preview link aur feedback, 30% preview approval, QA testing, aur aakhir mein 30% ke sath live launch aur handover.",
  },
  "what-to-prepare": {
    title: "Shuru Karne ke Liye Kya Chahiye?",
    response:
      "Zyada pareshani ki zaroorat nahi — sirf apna business naam, rough notes (kya pages chahiye), logo/colors (agar hon), aur photos/product list. Agar kuch tayyar nahi to hum copy polish ya scratch se likhne mein madad kar dete hain.",
  },
  "copywriting-content": {
    title: "Text Likhna aur Design Banana",
    response:
      "Agar aap ke paas rough notes hon to hum Light Polish (+$35) kar dete hain, aur agar bilkul scratch se text aur layout chahiye to +$80 add-on available hai.",
  },
  revisions: {
    title: "Revisions aur Design Feedback",
    response:
      "Starter Websites aur Online Stores mein 2 revision rounds shamil hain (MVPs mein 3). Agar design mein kuch pasand na aaye to hum live preview par jaldi layout, text ya colors adjust kar dete hain.",
  },
  "post-launch-support": {
    title: "Launch ke Baad Support",
    response:
      "Har launch ke sath free bug-fix support milta hai (Websites/Stores par 14 din, MVPs par 21 din) aur aik chhota walkthrough. Us ke baad koi zabardasti mahana fees nahi.",
  },
  "refund-cancellation": {
    title: "Cancellation aur Risk Protection",
    response:
      "Hum aap ka risk kam rakhte hain: 40/30/30 milestones live preview se jude hote hain. Agla hissa sirf tab pay karen jab aap kaam se mutmain hon, aur jitna pay kiya us ka completed code aap ke paas rehta hai.",
  },
  "invoice-nda": {
    title: "Invoice, Written Scope aur NDA",
    response:
      "Ji haan — har confirmed project se pehle saaf written scope aur itemized USD ya PKR invoice milti hai:",
    bullets: [
      "Written scope mein tamam pages, features, timeline aur revisions darj hoti hain",
      "Har 40 / 30 / 30 milestone ke liye alag itemized invoice",
      "Startup ideas ki hifazat ke liye request par mutual NDA sign hota hai",
    ],
  },
  "client-delays-pause": {
    title: "Agar Aap ki Taraf se Delay Ho Jaye?",
    response:
      "Karobar mein masroofiyat ho jati hai — hum baghair kisi penalty fee ke isay handle karte hain:",
    bullets: [
      "Launch date bas utne din aage barh jati hai jitne din kaam ruka rahe",
      "Aap ka preview link aur files 30 din tak bilkul mehfooz rehti hain",
      "30 din se zyada pause par wapsi par agli available slot confirm ki jati hai",
      "Agli payment sirf tab hoti hai jab kaam dobara shuru ho aur aap approve karen",
    ],
  },
  "domain-hosting": {
    title: "Domain aur Hosting ke Kharche",
    response:
      "Launch par domain aur hosting setup hamari taraf se free hota hai aur seedha aap ke naam par register hota hai (zero markup):",
    bullets: [
      "Global domain (.com): taqreeban $10–$15/saal",
      "Pakistani domain (.pk / .com.pk): standard PKNIC fee (aam tor par 2 saal)",
      "Hosting (Vercel): $0/mahina free tier zyada tar starter sites ke liye kafi hai",
      "SSL security (https:// padlock): bilkul free",
    ],
  },
  "pk-domains": {
    title: "Pakistan mein .pk Domains",
    response:
      "Ji haan, hum .com aur .pk / .com.pk dono domains aap ke apne naam par connect kar dete hain free SSL ke sath. Agar customers zyada tar Pakistan mein hain to .pk best hai; global ke liye .com behtar hai.",
  },
  "ownership-lockin": {
    title: "100% Malkiyat — Koi Lock-In Nahi",
    response:
      "Ji bilkul, 100% aap ki. Payment complete hone ke baad domain, hosting, database aur poora source code aap ka hota hai — koi bhi developer baad mein us par kaam kar sakta hai.",
  },
  "wordpress-vs-custom": {
    title: "WordPress / Wix banaam Custom Code",
    response:
      "Hum bhari WordPress ya Wix templates ki bajaye modern Next.js, React aur TypeScript use karte hain — taake mobile par site tez khule, plugins na tooten, aur koi mahana lock-in na ho. Easy editing ke liye Blog/CMS (+$50) lag sakta hai.",
  },
  "seo-speed": {
    title: "SEO, Google Ranking aur Speed",
    response:
      "Har site mein technical SEO pehle se shamil hota hai (saaf headings, meta titles, sitemap, robots file, compressed images). Mazeed keyword tuning aur analytics ke liye Advanced SEO (+$40) add ho sakta hai.",
  },
  "security-backups": {
    title: "Security, SSL aur Data Safety",
    response:
      "Har site automatic HTTPS/SSL, safe server-side API keys, aur modern code ke sath banti hai — koi purane vulnerable WordPress plugins nahi.",
  },
  "integrations-social": {
    title: "WhatsApp, Social aur Maps",
    response:
      "Ji haan — one-tap WhatsApp button, Instagram/Facebook/TikTok links, embedded Google Maps, booking links, aur Google Analytics / Meta Pixel sab aasani se connect ho jate hain.",
  },
  "pakistan-couriers": {
    title: "Pakistani Couriers (TCS, Leopards, PostEx, Trax)",
    response:
      "Hum courier setup aap ke rozana orders ke hisaab se rakhte hain taake shuru mein fuzool kharcha na ho:",
    bullets: [
      "Kam orders (1–20/din): Saaf COD orders email/WhatsApp par (city, phone, address ke sath) ya CSV export jo TCS, Leopards, PostEx ya Trax portal mein seedha dale",
      "Barhte orders (20+/din): Shopify store official courier apps ke sath (one-click booking aur tracking)",
      "Custom API booking: Merchant API key milne par Custom Portal ya Store upgrade mein available",
    ],
  },
  "custom-vs-wix-fiverr": {
    title: "Daurix banaam Wix aur Saste Fiverr Gigs",
    response:
      "Sasti templates aur DIY builders shuru mein kam lagte hain, magar slow speed, mahana fees, aur support gayab hone se baad mein dobara banwana parta hai:",
    bullets: [
      "Wix mein code lock rehta hai ($17+/mahina); yahan 100% source code aap ka hota hai",
      "Saaf written scope, phone par live previews, aur 14–21 din free bug-fix support",
      "Purani recycled themes nahi — aap ke karobar ke liye tez mobile-first custom code",
      "$60 se shuru karen aur usi codebase par aage upgrade karte jayen",
    ],
  },
  "why-fast-site-roi": {
    title: "Tez Website se Inquiries Kaise Barhti Hain?",
    response:
      "Hum jhooti sales guarantees nahi dete — magar aik tez aur bharose-mand site woh rukawatein khatam karti hai jo customers ko message ya order karne se rokti hain:",
    bullets: [
      "3G/4G mobile par fori loading taake Instagram ya Google visitors wapis na bhagen",
      "Saaf rates, asli kaam aur professional look se fori aitmaad banta hai",
      "One-tap WhatsApp, simple form, ya direct COD checkout — lambe DMs ki bajaye",
      "Clean SEO aur Meta Pixel/Analytics setup taake ads behtar result den",
    ],
  },
  "timezone-remote": {
    title: "Location, Time Zone aur Zubaan",
    response:
      "Hum remote-first studio hain jo Pakistan aur poori duniya ke clients ke sath kaam karta hai. Hum English aur Urdu dono mein WhatsApp, email, ya video call (PKT timings) par baat karte hain aur 1 working day mein jawab dete hain.",
  },
  "contact-direct": {
    title: "Seedha Rabta Karen",
    response:
      "Neeche diye gaye WhatsApp ya Contact Form buttons se seedha message bhejen — hum 1 business day ke andar khud jawab dete hain.",
  },
  "portfolio-overview": {
    title: "Hamara Live Portfolio (5 Projects)",
    response: "Yeh hamare 5 live aur mukammal projects hain:",
    bullets: [
      "Musarat Boutique — Luxury fashion storefront (Next.js + Shopify + Stripe)",
      "Byon.site — Industrial laser-cutting SVG platform (Rust/WASM + Next.js)",
      "FitNeura — 20+ health calculators (5,000+ monthly runs)",
      "Aaleimran Organization — Transparent NGO donation tracker",
      "Daurix Skills — AI skill-assessment platform (500+ verified badges)",
    ],
  },
  "project-byon": {
    title: "Case Study: Byon.site",
    response:
      "Byon.site industrial laser cutting ke liye tez SVG optimization platform hai (Rust/WebAssembly + Next.js), jo browser mein 50ms se kam mein CAD paths simplify karta hai.",
  },
  "project-musarat": {
    title: "Case Study: Musarat Boutique",
    response:
      "Musarat Boutique aik luxury fashion store hai jisay hum ne purani slow PHP site se Next.js + Shopify Storefront + Stripe par rebuild kiya — jis se mobile checkout conversions mein 45% izafa hua.",
  },
  "project-fitneura": {
    title: "Case Study: FitNeura",
    response:
      "FitNeura aik health-tech web app hai jis mein 20+ fitness/nutrition calculators hain aur 2 second se kam mein personalized PDF roadmap banta hai (5,000+ monthly calculations).",
  },
  "project-aaleimran": {
    title: "Case Study: Aaleimran Organization",
    response:
      "Aaleimran Organization aik transparent NGO donation portal hai (Next.js, Supabase, PostgreSQL) jo 25+ masajid, 150+ gharon aur 1,000+ mahana ration distribution ko track karta hai.",
  },
  "project-daurix-skills": {
    title: "Case Study: Daurix Skills",
    response:
      "Daurix Skills aik AI-driven skill assessment platform hai jo 10+ stacks mein asli technical output check kar ke verified Proof of Skill badges (500+) jari karta hai.",
  },
};

export function hasRomanUrduKbEntry(id: string): boolean {
  return Boolean(KB_ROMAN_URDU[id]);
}

export function localizeReplyToRomanUrdu(
  reply: AdvisorReply,
  currency: CurrencyCode
): AdvisorReply {
  const kb = KB_ROMAN_URDU[reply.id];
  if (kb) {
    return {
      ...reply,
      title: localizeUsdText(kb.title, currency),
      response: localizeUsdText(kb.response, currency),
      bullets: kb.bullets
        ? kb.bullets.map((b) => localizeUsdText(b, currency))
        : reply.bullets,
      lang: "ur",
    };
  }

  const starterStr = formatPrice(60, currency);

  if (reply.id === "greeting" || reply.id === "empty") {
    return {
      ...reply,
      title: "Daurix Solutions mein Khush Amdeed",
      response: `Assalam-o-Alaikum! Qeemat (${starterStr} se shuru), timeline, COD/payments, ya pichle kaam ke baare mein kuch bhi poochen — ya apna project batayen.`,
      lang: "ur",
    };
  }

  if (reply.id === "thanks") {
    return {
      ...reply,
      title: "Khushi Hui!",
      response:
        "Koi baat nahi! Jab bhi aap tayyar hon, Budget Planner check karen ya humein WhatsApp par message bhejen — hum 1 business day mein jawab dete hain.",
      lang: "ur",
    };
  }

  if (reply.id === "clarify-goal") {
    return {
      ...reply,
      title: "Aap Kis Tarah ka Project Banwana Chahte Hain?",
      response:
        "Sahi andaza dene ke liye aik chhota sawal — aap ka main maqsad kya hai? Neeche se koi option chunen ya apna business aur budget likh den:",
      lang: "ur",
    };
  }

  if (reply.id === "clarify-size") {
    return {
      ...reply,
      title: "Taqreeban Kitne Pages Chahiye?",
      response:
        "Bahut khoob! Exact estimate dikhane ke liye batayen ke launch par aap ko taqreeban kitne pages ya sections chahiye:",
      lang: "ur",
    };
  }

  if (reply.id === "fallback") {
    return {
      ...reply,
      title: "Is Sawal ka Jawab Khud Dete Hain",
      response:
        "Main is khaas sawal par andaza nahi lagana chahta. Neeche button par tap kar ke apna sawal seedha hamari team ko WhatsApp ya form par bhejen — hum 1 business day mein khud jawab denge.",
      lang: "ur",
    };
  }

  if (reply.id === "followup-undo") {
    return {
      ...reply,
      title: "Pichla Estimate Wapis Aa Gaya",
      response: "Aakhri tabdeeli undo kar di gayi hai. Yeh raha aap ka pichla estimate:",
      lang: "ur",
    };
  }

  if (reply.id === "followup-undo-empty") {
    return {
      ...reply,
      title: "Undo ke Liye Kuch Nahi",
      response:
        "Abhi koi pichli tabdeeli mojood nahi hai. Aap koi bhi feature add/remove kar ke naya estimate dekh sakte hain.",
      lang: "ur",
    };
  }

  if (reply.id.startsWith("followup-update-") && reply.estimateCard) {
    return {
      ...reply,
      title: `Updated Estimate: ${reply.estimateCard.typeLabel}`,
      response: `Aap ka ${reply.estimateCard.typeLabel} estimate update ho gaya hai (${reply.estimateCard.rangeLabel}, ${reply.estimateCard.timeline}). ${reply.response}`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("followup-payments-") && reply.title) {
    return {
      ...reply,
      title: reply.title.replace("Payment Split:", "Payment Hisse:"),
      response: `Aap ke current scope ke hisaab se 40 / 30 / 30 payment split yeh banti hai:`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("followup-timeline-") && reply.title) {
    return {
      ...reply,
      title: reply.title.replace("Timeline for Your", "Delivery Waqt:"),
      response: `Aap ke current scope ke mutabiq andazan delivery timeline yeh hai:`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("followup-example-")) {
    return {
      ...reply,
      title: "Milta Julta Live Project",
      response: "Hamare portfolio mein aap ke project se sab se qareebi misal yeh hai:",
      lang: "ur",
    };
  }

  if (reply.id.startsWith("deadline-")) {
    const daysMatch = reply.id.match(/-(\d+)$/);
    const daysLabel = daysMatch ? `${daysMatch[1]} din` : "aap ki target date";
    const urResponse = reply.id.startsWith("deadline-fits-")
      ? `Achhi khabar! ${daysLabel} Standard Pace ke andar aasani se fit ho jate hain — kisi rush fee ki zaroorat nahi.`
      : reply.id.startsWith("deadline-rush-")
        ? `Standard pace ${daysLabel} ke liye thora tight hoga, lekin Priority Rush (+25%) ke sath hum waqt par launch kar sakte hain agar jald shuru karen.`
        : `Saaf baat hai: ${daysLabel} Priority Rush ke liye bhi bohat tight hain. Behtar hoga ke pehle chhota Phase 1 launch karen ya target date thori aage kar len.`;
    return {
      ...reply,
      title: reply.title.replace("Deadline Check:", "Deadline Jaiza:"),
      response: urResponse,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("budget-low-")) {
    return {
      ...reply,
      title: "Kam Budget ke Sath Options",
      response: `Hamara sab se chhota package Starter Website hai jo ${starterStr} se shuru hota hai (40% kickoff, 30% preview, 30% launch taake ek sath poori raqam na deni pare). WhatsApp par batayen aap ko kya chahiye — hum imandari se guide karenge.`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("budget-fit-") && reply.estimateCard) {
    return {
      ...reply,
      title: "Yeh Aap ke Budget Mein Fit Hai",
      response: `Achi khabar — aap ke budget mein yeh ${reply.estimateCard.typeLabel} fit aata hai (${reply.estimateCard.rangeLabel}, ${reply.estimateCard.timeline}):`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("budget-gap-") && reply.estimateCard) {
    return {
      ...reply,
      title: "Smart Phase 1 Option",
      response: `Poora package thora upar jata hai, is liye best raasta yeh hai ke ${starterStr} Starter se Phase 1 shuru karen aur baad mein usi code par upgrade kar len. ${reply.response}`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("industry-") && reply.estimateCard) {
    return {
      ...reply,
      title: reply.title.replace("Recommended for", "Behtareen Option:"),
      response: `Aap ke karobar ke liye yeh shuruati estimate munasib rahega (${reply.estimateCard.timeline}) — kisi bhi waqt feature add ya pages kam-zyada karwa sakte hain:`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("combo-") && reply.estimateCard) {
    return {
      ...reply,
      title: reply.title.replace("Quick Estimate:", "Fori Andaza:"),
      response: `Aap ke chosen scope ke mutabiq shuruati estimate yeh hai (${reply.estimateCard.timeline}):`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("portfolio-like-") && reply.estimateCard) {
    return {
      ...reply,
      title: reply.title.replace("Build Similar to", "Is Jaisa Project:"),
      response: `Is tarah ke project ka shuruati estimate yeh hai (${reply.estimateCard.timeline}) — aap features ya pages apni zaroorat ke mutabiq badal sakte hain:`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("guided-") && reply.estimateCard) {
    return {
      ...reply,
      title: reply.title.replace("Recommended:", "Aap ke Liye Best:"),
      response: `Aap ki pasand ke mutabiq yeh sab se behtar shuruati option hai (${reply.estimateCard.timeline}) — mobile-first design, basic SEO aur 100% code malkiyat shamil hai:`,
      lang: "ur",
    };
  }

  if (reply.id.startsWith("multi-")) {
    const parts = reply.id.replace(/^multi-/, "").split("-");
    const translatedIntro = "Aap ke dono sawalon ka mukhtasar jawab yeh hai:";
    return {
      ...reply,
      response: parts.length > 0 ? translatedIntro : reply.response,
      lang: "ur",
    };
  }

  if (reply.comparison) {
    return {
      ...reply,
      response: "Dono options ka seedha muqabla neeche dekh len:",
      lang: "ur",
    };
  }

  return { ...reply, lang: "ur" };
}
