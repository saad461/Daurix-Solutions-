"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Section } from "@/components/layout/Section";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Calendar,
  MessageCircle,
} from "lucide-react";
import { Advisor } from "@/components/ai/Advisor";
import { submitContactForm } from "./actions";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const TYPE_PARAM_TO_LABEL: Record<string, string> = {
  website: "Business Website",
  ecommerce: "Online Store",
  mvp: "Startup MVP / Web App",
  custom: "Custom Portal / Tool",
};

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

function inferProjectType(typeParam: string, scope: string): string {
  if (TYPE_PARAM_TO_LABEL[typeParam]) {
    return TYPE_PARAM_TO_LABEL[typeParam];
  }
  const lower = scope.toLowerCase();
  if (lower.includes("online store") || lower.includes("e-commerce")) {
    return "Online Store";
  }
  if (lower.includes("startup mvp") || lower.includes("saas") || lower.includes("erp")) {
    return "Startup MVP / Web App";
  }
  if (lower.includes("custom portal") || lower.includes("health-tech") || lower.includes("ed-tech")) {
    return "Custom Portal / Tool";
  }
  return "Business Website";
}

function getPrefillContext(sourceParam: string, scope: string) {
  if (!scope) {
    return { heading: "", initialBrief: "" };
  }
  if (sourceParam === "project" || scope.toLowerCase().startsWith("similar to ")) {
    return {
      heading: "Inquiry based on a past project",
      initialBrief: `Interested in a similar build:\n${scope}\n\nProject details: `,
    };
  }
  if (sourceParam === "planner" || scope.includes("Estimated Budget")) {
    return {
      heading: "Included from Project Budget Planner",
      initialBrief: `Budget Planner Estimate:\n${scope}\n\nProject details: `,
    };
  }
  if (sourceParam === "advisor") {
    return {
      heading: "Included from Project Advisor",
      initialBrief: `From Project Advisor chat:\n${scope}\n\nAdditional details: `,
    };
  }
  return {
    heading: "Included project note",
    initialBrief: `${scope}\n\nProject details: `,
  };
}

export default function ContactClient() {
  const searchParams = useSearchParams();
  const prefilledScope = searchParams.get("scope") || "";
  const sourceParam = searchParams.get("source") || "";
  const typeParam = searchParams.get("type") || "";
  const prefill = getPrefillContext(sourceParam, prefilledScope);

  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [projectType, setProjectType] = useState(() =>
    inferProjectType(typeParam, prefilledScope)
  );
  const [replyMethod, setReplyMethod] = useState("Email");
  const [brief, setBrief] = useState(() => prefill.initialBrief);
  const [showPrefillBanner, setShowPrefillBanner] = useState(
    Boolean(prefilledScope)
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const appliedQueryRef = useRef(`${sourceParam}|${typeParam}|${prefilledScope}`);

  useEffect(() => {
    const nextKey = `${sourceParam}|${typeParam}|${prefilledScope}`;
    if (nextKey === appliedQueryRef.current || !prefilledScope) return;
    appliedQueryRef.current = nextKey;

    const nextPrefill = getPrefillContext(sourceParam, prefilledScope);
    const nextType = inferProjectType(typeParam, prefilledScope);
    const rafId = requestAnimationFrame(() => {
      setProjectType(nextType);
      setBrief(nextPrefill.initialBrief);
      setShowPrefillBanner(true);
      setResult(null);
      setFieldErrors((prev) => ({ ...prev, message: undefined }));
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(rafId);
  }, [prefilledScope, sourceParam, typeParam]);

  const isPhoneRequired = replyMethod === "Phone / WhatsApp";
  const whatsappHref = getWhatsAppHref(
    prefilledScope
      ? `Hi Daurix Solutions, I'd like to discuss this:\n${prefilledScope.slice(0, 360)}`
      : "Hi Daurix Solutions, I'd like to discuss a project."
  );

  function validateForm(formData: FormData): FieldErrors {
    const errors: FieldErrors = {};
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const phone = ((formData.get("phone") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (isPhoneRequired && phone.replace(/\D/g, "").length < 7) {
      errors.phone =
        "Please include your phone or WhatsApp number so we can reply there.";
    }
    if (message.length < 10) {
      errors.message =
        "Please add a short note about what you want to build (10+ characters).";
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
    setResult(null);
    startTransition(async () => {
      const response = await submitContactForm(formData);
      setResult(response);
      if (response.success) {
        formRef.current?.reset();
        setBrief("");
        setProjectType("Business Website");
        setReplyMethod("Email");
        setShowPrefillBanner(false);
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
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field blank</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {result && !result.success && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium space-y-1.5"
                  >
                    <p>{result.message}</p>
                    <p className="text-red-700/90">
                      Or reach us directly at{" "}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="underline font-semibold"
                      >
                        {siteConfig.email}
                      </a>{" "}
                      /{" "}
                      <a
                        href={siteConfig.phoneHref}
                        className="underline font-semibold font-mono tabular-nums"
                      >
                        {siteConfig.phone}
                      </a>{" "}
                      or{" "}
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                {showPrefillBanner && prefilledScope && (
                  <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#334155] space-y-1">
                    <p className="font-semibold text-[#0F172A]">
                      {prefill.heading}
                    </p>
                    <p className="text-[#475569] leading-relaxed whitespace-pre-line">
                      {prefilledScope}
                    </p>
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
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      onChange={() => {
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors ${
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
                      Email Address <span className="text-[#475569]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      onChange={() => {
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors ${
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
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    >
                      <option value="Business Website">Business Website</option>
                      <option value="Online Store">Online Store</option>
                      <option value="Startup MVP / Web App">Startup MVP / Web App</option>
                      <option value="Custom Portal / Tool">Custom Portal / Tool</option>
                      <option value="Not sure yet">Not sure yet</option>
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
                      value={replyMethod}
                      onChange={(e) => {
                        const next = e.target.value;
                        setReplyMethod(next);
                        if (next !== "Phone / WhatsApp" && fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    >
                      <option value="Email">Email</option>
                      <option value="Phone / WhatsApp">Phone / WhatsApp</option>
                      <option value="Video Call">Video Call</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      Business Name (Optional)
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your business or brand"
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold text-[#0F172A] block"
                    >
                      {isPhoneRequired ? (
                        <>
                          Phone / WhatsApp <span className="text-[#475569]">*</span>
                        </>
                      ) : (
                        "Phone / WhatsApp (Optional)"
                      )}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required={isPhoneRequired}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      placeholder="With country code, e.g. +92 300 1234567"
                      onChange={() => {
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors ${
                        fieldErrors.phone
                          ? "border-red-400 focus:border-red-600"
                          : "border-[#CBD5E1] focus:border-[#0F172A]"
                      }`}
                    />
                    {fieldErrors.phone ? (
                      <p role="alert" className="text-xs text-red-600 font-medium">
                        {fieldErrors.phone}
                      </p>
                    ) : isPhoneRequired ? (
                      <p className="text-xs text-[#475569]">
                        Required so we can message or call you back directly.
                      </p>
                    ) : null}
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
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] focus:border-[#0F172A] focus:bg-white outline-none transition-colors"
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
                    className={`w-full bg-[#F8FAFC] border rounded-lg px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white outline-none transition-colors resize-none ${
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

                <div className="flex items-start gap-3 text-[#475569]">
                  <MapPin size={17} className="text-[#0F172A] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="block">{siteConfig.location}</span>
                    <span className="block text-xs text-[#64748B]">
                      {siteConfig.languages}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full py-2.5 px-4 bg-[#F8FAFC] hover:bg-[#0F172A] border border-[#0F172A] text-[#0F172A] hover:text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <MessageCircle size={15} />
                  <span>Chat on WhatsApp</span>
                </a>

                {siteConfig.bookingUrl && (
                  <a
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 min-h-[42px]"
                  >
                    <Calendar size={14} />
                    <span>Book a 20-Min Discovery Call</span>
                  </a>
                )}
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5 text-xs">
                <p className="font-semibold text-[#0F172A]">
                  Accepted Payment Methods
                </p>
                <div className="space-y-1 text-[#475569] leading-relaxed">
                  <p>
                    <span className="font-semibold text-[#0F172A]">Pakistan (PKR):</span>{" "}
                    {siteConfig.localPaymentMethods.join(" · ")}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F172A]">International (USD):</span>{" "}
                    {siteConfig.internationalPaymentMethods.join(" · ")}
                  </p>
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Account details are shared privately once your quote is confirmed.
                </p>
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
  );
}
