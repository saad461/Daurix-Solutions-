"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const company = formData.get("company") as string;
  const phone = formData.get("phone") as string;
  const source = formData.get("source") as string;
  const message = formData.get("message") as string;

  try {
    if (!process.env.RESEND_API_KEY) {
       console.log("Resend API Key missing. Form submission:", { name, email, company, phone, source, message });
       // We still simulate success for the demo/fallback
       await new Promise((resolve) => setTimeout(resolve, 1000));
       return { success: true, message: "Thank you for your message! (Development Mode: No email sent)" };
    }

    const { error } = await resend.emails.send({
      from: 'Daurix Solutions <onboarding@resend.dev>',
      to: ['info@daurixsolutions.com'],
      subject: `New Project Inquiry from ${name}`,
      replyTo: email,
      text: `
        Name: ${name}
        Email: ${email}
        Company: ${company || "N/A"}
        Phone: ${phone || "N/A"}
        Source: ${source}

        Message:
        ${message}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, message: "Failed to send message. Please try again later." };
    }

    return { success: true, message: "Thank you for your message! Our team will get back to you within 24 hours." };
  } catch (err) {
    console.error("Submission error:", err);
    return { success: false, message: "An unexpected error occurred. Please try again." };
  }
}
