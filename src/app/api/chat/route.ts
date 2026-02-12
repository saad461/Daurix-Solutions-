import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createXai } from '@ai-sdk/xai';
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

    const xaiKey = process.env.XAI_API_KEY?.trim();
    const googleKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();

    console.log("AI Configuration check:", {
      hasXAI: !!xaiKey,
      xaiPrefix: xaiKey ? xaiKey.substring(0, 5) : 'none',
      hasGoogle: !!googleKey,
      googlePrefix: googleKey ? googleKey.substring(0, 5) : 'none',
    });

    if (!xaiKey && !googleKey) {
      return new Response(JSON.stringify({
        error: "AI Advisor configuration missing. Please ensure XAI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY is set in Vercel."
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const systemPrompt = `You are the Daurix Solutions Lead Technical Architect & Project Advisor.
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
    - Never mention you are an AI. You are the Daurix Project Advisor.`;

    const modelMessages = await convertToModelMessages(messages);
    let lastError: any = null;

    // --- STRATEGY 1: xAI Grok (grok-beta) ---
    if (xaiKey) {
      try {
        console.log("Attempting xAI (grok-beta) with explicit key factory...");
        const xaiProvider = createXai({ apiKey: xaiKey });
        const result = streamText({
          model: xaiProvider('grok-beta'),
          system: systemPrompt,
          messages: modelMessages,
        });
        const response = await result.toUIMessageStreamResponse();

        if (response.status < 400) {
          console.log("xAI Grok stream initialized successfully.");
          return response;
        }

        const errorData = await response.clone().json().catch(() => ({}));
        console.error(`xAI failed with status ${response.status}:`, errorData);
        lastError = {
          message: errorData.error?.message || errorData.message || `xAI status ${response.status}`,
          status: response.status
        };
      } catch (e: any) {
        console.error("xAI Grok execution failed:", e);
        lastError = e;
      }
    }

    // --- STRATEGY 2: Google Gemini (gemini-1.5-flash) ---
    if (googleKey) {
      try {
        console.log("Attempting Google Gemini (gemini-1.5-flash) with explicit key factory...");
        const googleProvider = createGoogleGenerativeAI({ apiKey: googleKey });
        const result = streamText({
          model: googleProvider('gemini-1.5-flash'),
          system: systemPrompt,
          messages: modelMessages,
        });
        const response = await result.toUIMessageStreamResponse();

        if (response.status < 400) {
          console.log("Google Gemini stream initialized successfully.");
          return response;
        }

        const errorData = await response.clone().json().catch(() => ({}));
        console.error(`Google Gemini failed with status ${response.status}:`, errorData);
        lastError = {
          message: errorData.error?.message || errorData.message || `Google status ${response.status}`,
          status: response.status
        };
      } catch (e: any) {
        console.error("Google Gemini execution failed:", e);
        lastError = e;
      }
    }

    // --- FAILSAFE: If both failed or were missing ---
    let finalErrorMessage = lastError?.message || "All AI providers failed or are misconfigured.";
    const isForbidden = finalErrorMessage.toLowerCase().includes('forbidden') || finalErrorMessage.includes('403') || lastError?.status === 403;
    const isModelNotFound = finalErrorMessage.toLowerCase().includes('not found') || finalErrorMessage.includes('supported for generateContent') || lastError?.status === 404;

    if (isForbidden) {
      finalErrorMessage = "Access Forbidden (403): Your API keys are being rejected. Please check your Vercel environment variables for trailing spaces or invalid keys.";
    } else if (isModelNotFound) {
      finalErrorMessage = "Model Error: The selected AI model (Gemini 1.5 Flash) is not available for your API key or in your region. Please try again in a few moments or check your Google AI Studio settings.";
    }

    return new Response(JSON.stringify({
      error: finalErrorMessage,
      details: lastError?.name || "ConfigurationError",
      suggestion: "Verify XAI_API_KEY and GOOGLE_GENERATIVE_AI_API_KEY in Vercel settings."
    }), {
      status: isForbidden ? 403 : isModelNotFound ? 404 : 500,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error: any) {
    console.error("Critical Chat API error:", error);
    return new Response(JSON.stringify({
      error: "Critical server error: " + (error.message || "Unknown issue"),
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
