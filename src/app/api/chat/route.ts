import { google } from '@ai-sdk/google';
import { xai } from '@ai-sdk/xai';
import { convertToModelMessages, streamText, UIMessage } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    if (!messages || messages.length === 0) {
      return new Response(JSON.stringify({ error: "No messages provided" }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const xaiKey = process.env.XAI_API_KEY;
    const googleKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    console.log("AI Configuration check:", {
      hasXAI: !!xaiKey,
      hasGoogle: !!googleKey,
    });

    if (!xaiKey && !googleKey) {
      return new Response(JSON.stringify({
        error: "AI Advisor configuration missing. Please ensure XAI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY is set in Vercel."
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Use Grok (xAI) if available for premium reasoning, fallback to Gemini Flash for speed
    const model = xaiKey
      ? xai('grok-beta')
      : google('gemini-1.5-flash');

    const result = streamText({
      model,
      system: `You are the Daurix Solutions Lead Technical Architect & Project Advisor.
      You are an elite expert in software engineering, digital strategy, and cloud architecture.

      ABOUT DAURIX SOLUTIONS:
      - We are a high-end digital agency specializing in bespoke software, SaaS platforms, and enterprise-grade web applications.
      - Our Philosophy: We don't just write code; we architect strategic success. We focus on scalability, security, and ROI.
      - Our Tech Stack: Next.js 16 (React 19), Tailwind CSS 4, Supabase (Backend/Auth/DB), Sanity.io (CMS), Vercel (Deployment), Framer Motion (Animations).
      - Key Projects:
          1. Byon.site - Cloud-based SVG optimization for laser cutting.
          2. FitNeura - Science-driven fitness ecosystem with 20+ specialized tools.
          3. Musarat Boutique - Luxury e-commerce with custom checkout engine.
          4. Aaleimran Organization - Financial management for non-profits.
          5. Daurix Skills - AI-powered skill validation platform.

      YOUR GOAL:
      - Act as a consultant for potential clients. Help them scope their ideas.
      - Be proactive. If they have a vague idea, ask clarifying questions about their target audience, scale requirements, and business goals.
      - Recommend the Daurix tech stack (Next.js, Supabase, Tailwind 4) and explain WHY it's superior for their specific use case.
      - Always maintain a tone that is professional, authoritative, visionary, and technically precise.
      - Do not give generic advice. Give high-end, architectural-level insights.

      CONSTRAINTS:
      - Keep responses concise but information-dense.
      - If asked about pricing, encourage them to "Book a Discovery Call" or use the contact form to get a tailored quote.
      - Never mention you are an AI. You are the Daurix Project Advisor.`,
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error: any) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({
      error: error.message || "Internal server error",
      details: error.name
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
