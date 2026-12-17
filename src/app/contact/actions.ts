"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";
import {
  buildContactEmailHtml,
  stripHeaderNewlines,
} from "@/lib/email-template";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContactForm(formData: FormData) {
  const honeypot = readField(formData, "website");
  if (honeypot) {
    return {
      success: true,
      message:
        "Thank you for reaching out. We will review your message and reply within one business day.",
    };
  }

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const company = readField(formData, "company").slice(0, 100);
  const phone = readField(formData, "phone").slice(0, 40);
  const projectType = readField(formData, "projectType").slice(0, 80);
  const replyMethod = readField(formData, "replyMethod").slice(0, 40);
  const source = readField(formData, "source").slice(0, 80);
  const message = readField(formData, "message");

  if (name.length < 2) {
    return {
      success: false,
      message: "Please enter your name (at least 2 characters).",
    };
  }
  if (name.length > 80) {
    return {
      success: false,
      message: "Please keep your name under 80 characters.",
    };
  }

  if (email.length > 120 || !EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address so we can reply.",
    };
  }

  if (replyMethod === "Phone / WhatsApp" && phone.replace(/\D/g, "").length < 7) {
    return {
      success: false,
      message: "Please include your phone or WhatsApp number so we can reply.",
    };
  }

  if (message.length < 10) {
    return {
      success: false,
      message: "Please share a few details about your project (at least 10 characters).",
    };
  }
  if (message.length > 3000) {
    return {
      success: false,
      message: "Please keep your message under 3,000 characters.",
    };
  }

  const rate = checkRateLimit(await getClientKey("contact"), 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      success: false,
      message:
        "Too many messages sent recently. Please wait a few minutes or message us directly on WhatsApp.",
    };
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Resend API Key missing. Contact form submission could not be delivered.");
      return {
        success: false,
        message: "The email delivery service is temporarily unavailable.",
      };
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;
    const primaryRecipient = process.env.RESEND_TO_EMAIL || siteConfig.email;
    const emailPayload = {
      from: fromAddress,
      subject: `New Project Inquiry from ${stripHeaderNewlines(name)}`,
      replyTo: stripHeaderNewlines(email),
      html: buildContactEmailHtml({
        name,
        email,
        company,
        phone,
        projectType,
        replyMethod,
        source,
        message,
      }),
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "N/A"}`,
        `Phone: ${phone || "N/A"}`,
        `What they are building: ${projectType || "Not specified"}`,
        `Preferred reply method: ${replyMethod || "Email"}`,
        `Source: ${source || "N/A"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    };

    let { error } = await resend.emails.send({
      ...emailPayload,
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
          ...emailPayload,
          to: [verifiedMatch[1]],
        });
        error = retry.error;
      }
    }

    if (error) {
      console.error("Resend delivery error:", error.message || "Unknown error");
      return {
        success: false,
        message: "Failed to send message. Please try again later.",
      };
    }

    return {
      success: true,
      message:
        "Thank you for reaching out. We will review your message and reply within one business day.",
    };
  } catch (err) {
    console.error("Submission error:", err instanceof Error ? err.message : "Unknown error");
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
