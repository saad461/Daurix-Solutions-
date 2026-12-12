"use client";

import React, { useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { Mail, Phone, MapPin, Send, Check, Copy, Calendar } from "lucide-react";
import { Advisor } from "@/components/ai/Advisor";
import { submitContactForm } from "./actions";
import { siteConfig } from "@/lib/site-config";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const nextSteps = [
  {
    step: "01",
    title: "Reply within 24 hrs",
    detail: "We read your note personally and send back initial thoughts or clarifying questions.",
  },
  {
    step: "02",
    title: "Quick 20-min chat",
    detail: "A relaxed, jargon-free call (or email thread) to walk through your goals and options.",
  },
  {
    step: "03",
    title: "Fixed plan & timeline",
    detail: "You receive a clear price, milestone schedule, and launch date before any commitment.",
  },
];

export default function ContactClient() {
  const searchParams = useSearchParams();
  const prefilledScope = searchParams.get("scope") || "";
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [brief, setBrief] = useState(() =>
    prefilledScope
      ? `Budget Planner Estimate:\n${prefilledScope}\n\nProject details: `
      : ""
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  function validateForm(formData: FormData): FieldErrors {
    const errors: FieldErrors = {};
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      errors.message = "Please add a short note about what you want to build (10+ characters).";
    }
    return errors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const errors = validateForm(formData);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    startTransition(async () => {
      const response = await submitContactForm(formData);
      setResult(response);
      if (response.success) {
        formRef.current?.reset();
        setBrief("");
      }
    });
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  }

  return (
    <div className="bg-white text-[#0F172A]">
      <Section className="pt-28 md:pt-36 pb-12 border-b border-[#CBD5E1] bg-white bg-arch-grid">
        <p className="text-xs font-semibold text-[#0F172A] mb-3 animate-enter-up">
          Get in Touch
        </p>
        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#0F172A] max-w-3xl mb-5 animate-enter-up"
          style={{ animationDelay: "70ms" }}
        >
          Let&apos;s talk about your project.
        </h1>
        <p
          className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed animate-enter-up"
          style={{ animationDelay: "140ms" }}
        >
          Share what you want to build, your rough timeline, or any questions you have. We reply to every message within one business day.
        </p>
      </Section>

      <Section className="py-12 md:py-16 bg-[#F1F5F9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-10 shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
            {result?.success ? (
              <div className="py-12 space-y-5 animate-panel-in">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <Check size={18} />
                  <span>Inquiry Received</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Thank you for reaching out.
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed max-w-md">
                  {result.message}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setFieldErrors({});
                  }}
                  className="px-5 py-2.5 text-xs font-semibold border border-[#94A3B8] hover:border-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#475569] rounded-lg text-[#0F172A] transition-colors cursor-pointer min-h-[42px]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
                {result && !result.success && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
                  >
                    {result.message}
                  </div>
                )}

                {prefilledScope && (
                  <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#334155] space-y-1">
                    <p className="font-semibold text-[#0F172A]">
                      Included from Project Budget Planner
                    </p>
                    <p className="text-[#475569] leading-relaxed">{prefilledScope}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Full Name <span className="text-[#475569]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(fieldErrors.name)}
                      onChange={() => {
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors ${
                        fieldErrors.name
                          ? "border-red-400 focus:border-red-600"
                          : "border-[#CBD5E1] focus:border-[#0F172A]"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="text-xs text-red-600 font-medium">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Work Email <span className="text-[#475569]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      onChange={() => {
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors ${
                        fieldErrors.email
                          ? "border-red-400 focus:border-red-600"
                          : "border-[#CBD5E1] focus:border-[#0F172A]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="text-xs text-red-600 font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-project-type"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      What are you building?
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      defaultValue="Business Website"
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    >
                      <option>Business Website</option>
                      <option>Online Store</option>
                      <option>Startup MVP / Web App</option>
                      <option>Custom Portal / Tool</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-reply-method"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Preferred Reply Method
                    </label>
                    <select
                      id="contact-reply-method"
                      name="replyMethod"
                      defaultValue="Email"
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    >
                      <option>Email</option>
                      <option>Phone / WhatsApp</option>
                      <option>Video Call</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Company (Optional)
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Your business name"
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-source"
                    className="text-xs font-semibold text-[#0F172A] block"
                  >
                    How did you hear about us?
                  </label>
                  <select
                    id="contact-source"
                    name="source"
                    defaultValue="Google Search"
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                  >
                    <option>Google Search</option>
                    <option>LinkedIn</option>
                    <option>Referral</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-[#0F172A] block"
                  >
                    Project Brief <span className="text-[#475569]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={brief}
                    aria-invalid={Boolean(fieldErrors.message)}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell us what you want to build, your timeline, or any questions..."
                    className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors resize-none ${
                      fieldErrors.message
                        ? "border-red-400 focus:border-red-600"
                        : "border-[#CBD5E1] focus:border-[#0F172A]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p role="alert" className="text-xs text-red-600 font-medium">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-3.5 px-6 bg-[#0F172A] hover:bg-[#334155] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[48px] cursor-pointer disabled:opacity-50"
                >
                  <span>{isPending ? "Sending Message..." : "Send Message"}</span>
                  {!isPending && <Send size={15} />}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-8 space-y-5 shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-[#475569] hover:text-[#0F172A] transition-colors min-w-0"
                  >
                    <Mail size={17} className="text-[#0F172A] shrink-0" />
                    <span className="font-medium text-[#0F172A] truncate">
                      {siteConfig.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] rounded-md transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {emailCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{emailCopied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 text-[#475569] hover:text-[#0F172A] transition-colors"
                >
                  <Phone size={17} className="text-[#0F172A] shrink-0" />
                  <span className="font-mono tabular-nums text-xs text-[#0F172A]">
                    {siteConfig.phone}
                  </span>
                </a>

                <div className="flex items-center gap-3 text-[#475569]">
                  <MapPin size={17} className="text-[#0F172A] shrink-0" />
                  <span>{siteConfig.location}</span>
                </div>

                {siteConfig.bookingUrl && (
                  <a
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full py-2.5 px-4 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[42px]"
                  >
                    <Calendar size={14} />
                    <span>Book a 20-Min Discovery Call</span>
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#CBD5E1] rounded-2xl p-6 md:p-8 space-y-4 shadow-[0_14px_32px_-20px_rgba(15,23,42,0.12)]">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                What Happens Next
              </h2>
              <ol className="space-y-4">
                {nextSteps.map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5">
                    <span className="font-mono tabular-nums text-xs font-bold text-[#0F172A] bg-[#F1F5F9] border border-[#E2E8F0] rounded-md px-2 py-1 shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <Advisor />
          </div>
        </div>
      </Section>
    </div>
  );
}
