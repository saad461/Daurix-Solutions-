import Fuse from "fuse.js";
import { KNOWLEDGE_BASE, FALLBACK_INTENT, type Intent } from "./knowledge";

const fuseOptions = {
  keys: ["keywords", "title"],
  threshold: 0.5, // Increased for better matching of conversational queries
  includeScore: true,
  shouldSort: true,
};

const fuse = new Fuse(KNOWLEDGE_BASE, fuseOptions);

export interface EngineResponse {
  id: string;
  title: string;
  response: string;
  intentsDetected: string[];
  suggestions: string[];
  confidence: number;
}

export function processQuery(query: string): EngineResponse {
  const trimmedQuery = query.trim().toLowerCase();
  if (!trimmedQuery) {
    return {
      id: "empty",
      title: "How can I help?",
      response: "Please describe your project vision, and I'll provide a technical architecture proposal.",
      intentsDetected: [],
      suggestions: ["Build a SaaS", "E-commerce details", "AI Integration"],
      confidence: 1,
    };
  }

  const results = fuse.search(trimmedQuery);

  if (results.length === 0) {
    return {
      id: FALLBACK_INTENT.id,
      title: FALLBACK_INTENT.title,
      response: FALLBACK_INTENT.response,
      intentsDetected: [],
      suggestions: FALLBACK_INTENT.suggestions,
      confidence: 0,
    };
  }

  // Get the best match
  const bestMatch = results[0];
  const confidence = 1 - (bestMatch.score || 0);

  // If we have multiple high-confidence matches from different categories,
  // we can potentially combine them or acknowledge them.
  // For now, let's take the top 2 if they are both high confidence
  const relevantMatches = results
    .filter(r => (1 - (r.score || 1)) > 0.6)
    .slice(0, 2);

  if (relevantMatches.length > 1) {
    const primary = relevantMatches[0].item;
    const secondary = relevantMatches[1].item;

    // Combine into a multi-intent response
    return {
      id: `combined-${primary.id}-${secondary.id}`,
      title: `${primary.title} & ${secondary.title}`,
      response: `${primary.response}\n\nAdditionally, for the ${secondary.title} aspects, we leverage ${secondary.response.toLowerCase().substring(0, 100)}...`,
      intentsDetected: relevantMatches.map(r => r.item.title),
      suggestions: [...new Set([...primary.suggestions, ...secondary.suggestions])].slice(0, 4),
      confidence,
    };
  }

  const item = bestMatch.item;
  return {
    id: item.id,
    title: item.title,
    response: item.response,
    intentsDetected: [item.title],
    suggestions: item.suggestions,
    confidence,
  };
}
