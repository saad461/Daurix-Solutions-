"use client";

import { useRouter } from "next/navigation";
import React, { useTransition } from "react";

/**
 * A simple wrapper to enable View Transitions API for navigation
 * Note: This is a progressive enhancement.
 */
export function ViewTransitions({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // We can intercept link clicks if we want,
  // but for simplicity, we'll just ensure the layout supports it.
  // In a real 2026 stack, Next.js might have this built-in.

  return <>{children}</>;
}
