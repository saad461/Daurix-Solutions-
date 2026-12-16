"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

export async function submitContactForm(formData: FormData) {
  const honeypot = ((formData.get("website") as string) || "").trim();
  if (honeypot) {
    return {
      success: true,
      message:
        "Thank you for reaching out. We will review your message and reply within one business day.",
    };
  }

  const name = ((formData.get("name") as string) || "").trim();
  const email = ((formData.get("email") as string) || "").trim();
  const company = ((formData.get("company") as string) || "").trim();
  const phone = ((formData.get("phone") as string) || "").trim();
  const projectType = ((formData.get("projectType") as string) || "").trim();
  const replyMethod = ((formData.get("replyMethod") as string) || "").trim();
  const source = ((formData.get("source") as string) || "").trim();
  const message = ((formData.get("message") as string) || "").trim();

  if (name.length < 2) {
    return {
      success: false,
      message: "Please enter your name (at least 2 characters).",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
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
      subject: `New Project Inquiry from ${name}`,
      replyTo: email,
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

    if (error && error.message) {
      const verifiedMatch = error.message.match(/\(([^)@\s]+@[^)@\s]+)\)/);
      if (verifiedMatch && verifiedMatch[1] !== primaryRecipient) {
        const retry = await resend.emails.send({
          ...emailPayload,
          to: [verifiedMatch[1]],
        });
        error = retry.error;
      }
    }

    if (error) {
      console.error("Resend error:", error);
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
    console.error("Submission error:", err);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
