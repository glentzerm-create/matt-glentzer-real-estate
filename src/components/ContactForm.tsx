"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { INQUIRY_TYPES, SMS_CONSENT_TEXT } from "@/lib/business";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (success) {
      successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [success]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: String(formData.get("fullName") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          inquiryType: String(formData.get("inquiryType") ?? ""),
          message: String(formData.get("message") ?? ""),
          smsConsent: formData.get("smsConsent") === "on",
          company: String(formData.get("company") ?? ""),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string; message?: string };
      if (!response.ok || !result.ok) {
        setStatus("error");
        setError(result.error || "We could not send your message. Please try again.");
        return;
      }
      form.reset();
      setStatus("success");
      setSuccess(
        result.message ||
          "Thank you. Your message was received. Matt Glentzer will follow up using the contact information you provided.",
      );
    } catch {
      setStatus("error");
      setError("We could not send your message. Please call or email instead.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => {
        if (success) setSuccess("");
        if (error) setError("");
      }}
      className="space-y-5"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-navy">
          Full Name <span className="text-barn">*</span>
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-navy">
          Email <span className="text-barn">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-navy">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="inquiryType" className="mb-1 block text-sm font-semibold text-navy">
          Inquiry Type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          defaultValue="General Question"
          className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-navy"
        >
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-navy"
        />
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
        <input
          id="smsConsent"
          name="smsConsent"
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-navy"
        />
        <label htmlFor="smsConsent" className="text-sm leading-6 text-ink-soft">
          {SMS_CONSENT_TEXT}
          <Link href="/privacy-policy" className="font-semibold text-barn underline">
            Privacy Policy
          </Link>
        </label>
      </div>

      {error ? <p className="text-sm text-barn">{error}</p> : null}
      {success ? (
        <p
          ref={successRef}
          role="status"
          className="rounded-2xl border border-field/30 bg-[#eef4ec] px-4 py-3 text-sm font-medium text-field"
        >
          {success}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-barn px-6 py-3 text-sm font-semibold text-white hover:bg-barn-dark disabled:opacity-70"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
