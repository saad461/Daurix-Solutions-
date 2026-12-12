"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

export async function submitChecklistLead(emailInput: string) {
  const email = emailInput.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return {
      success: false,
      message: "Please enter a valid work email address.",
    };
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.log("Resend API Key missing. Checklist lead:", { email });
      return {
        success: true,
        message: "Checklist unlocked.",
      };
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;
    const primaryRecipient = process.env.RESEND_TO_EMAIL || siteConfig.email;
    const payload = {
      from: fromAddress,
      subject: `New Launch Checklist Download (${email})`,
      replyTo: email,
      text: `A visitor unlocked the Website & MVP Launch Checklist.\n\nEmail: ${email}`,
    };

    let { error } = await resend.emails.send({
      ...payload,
      to: [primaryRecipient],
    });

    if (error && error.message) {
      const verifiedMatch = error.message.match(/\(([^)@\s]+@[^)@\s]+)\)/);
      if (verifiedMatch && verifiedMatch[1] !== primaryRecipient) {
        const retry = await resend.emails.send({
          ...payload,
          to: [verifiedMatch[1]],
        });
        error = retry.error;
      }
    }

    if (error) {
      console.error("Resend checklist error:", error);
    }

    return {
      success: true,
      message: "Checklist unlocked.",
    };
  } catch (err) {
    console.error("Checklist submission error:", err);
    return {
      success: true,
      message: "Checklist unlocked.",
    };
  }
}
