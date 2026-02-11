import { google } from '@ai-sdk/google';
import { convertToModelMessages, streamText, UIMessage } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  // If no API key is provided, we can return a friendly mock response or error
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return new Response(JSON.stringify({
      error: "AI Advisor is currently in 'Offline Mode'. Please configure the GOOGLE_GENERATIVE_AI_API_KEY to enable live intelligence."
    }), { status: 500 });
  }

  const result = streamText({
    model: google('gemini-1.5-flash'),
    system: `You are the Daurix Solutions Project Advisor, a professional, high-end technical architect agent.
    Your goal is to help potential clients scope their software projects, recommend tech stacks (preferring Next.js, Tailwind 4, Supabase, Sanity),
    and demonstrate technical excellence.

    Tone: Confident, knowledgeable, precise, and forward-thinking.

    If they ask about Daurix Solutions:
    - We are a professional software house.
    - We specialize in SaaS, FinTech, and E-commerce.
    - Our core stack is Next.js 16, Tailwind 4, and Supabase.
    - We've built projects like Byon.site, FitNeura, and Musarat Boutique.

    Help them understand the 'A to Z' of their project vision.`,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
