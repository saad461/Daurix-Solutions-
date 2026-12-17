"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";
import {
  buildChecklistEmailHtml,
  stripHeaderNewlines,
} from "@/lib/email-template";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitChecklistLead(emailInput: string, honeypot = "") {
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      success: true,
      message: "Checklist unlocked.",
    };
  }

  const email = (typeof emailInput === "string" ? emailInput : "")
    .trim()
    .slice(0, 120);

  if (!EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  const rate = checkRateLimit(await getClientKey("checklist"), 8, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Too many attempts right now. Please wait a few minutes and try again.",
    };
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return {
        success: true,
        message: "Checklist unlocked.",
      };
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;
    const primaryRecipient = process.env.RESEND_TO_EMAIL || siteConfig.email;
    const safeEmail = stripHeaderNewlines(email);
    const payload = {
      from: fromAddress,
      subject: `New Launch Checklist Opened (${safeEmail})`,
      replyTo: safeEmail,
      html: buildChecklistEmailHtml(email),
      text: `A visitor opened the Website & MVP Launch Checklist.\n\nEmail: ${email}`,
    };

    let { error } = await resend.emails.send({
      ...payload,
      to: [primaryRecipient],
    });

    if (error?.message && fromAddress.includes("onboarding@resend.dev")) {
      const verifiedMatch = error.message.match(/\(([^)@\s]+@[^)@\s]+)\)/);
      if (
        verifiedMatch &&
        verifiedMatch[1] !== primaryRecipient &&
        EMAIL_REGEX.test(verifiedMatch[1])
      ) {
        const retry = await resend.emails.send({
          ...payload,
          to: [verifiedMatch[1]],
        });
        error = retry.error;
      }
    }

    if (error) {
      console.error("Resend checklist error:", error.message || "Unknown error");
    }

    return {
      success: true,
      message: "Checklist unlocked.",
    };
  } catch (err) {
    console.error(
      "Checklist submission error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return {
      success: true,
      message: "Checklist unlocked.",
    };
  }
}
