import { INQUIRY_TYPES, type InquiryType } from "@/lib/business";

export type ContactPayload = {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  message: string;
  smsConsent: boolean;
};

export type ContactValidation =
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(input: unknown): ContactValidation {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }

  const body = input as Record<string, unknown>;
  const honeypot = asTrimmedString(body.company);
  if (honeypot !== "") {
    return { ok: false, error: "Unable to submit this form." };
  }

  const fullName = asTrimmedString(body.fullName);
  const email = asTrimmedString(body.email).toLowerCase();
  const phone = asTrimmedString(body.phone);
  const inquiryType = asTrimmedString(body.inquiryType);
  const message = asTrimmedString(body.message);
  const smsConsent = body.smsConsent === true;

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (phone !== "" && !PHONE_PATTERN.test(phone)) {
    return { ok: false, error: "Please enter a valid phone number, or leave it blank." };
  }
  if (!INQUIRY_TYPES.includes(inquiryType as InquiryType)) {
    return { ok: false, error: "Please choose an inquiry type." };
  }
  if (message.length < 5 || message.length > 4000) {
    return { ok: false, error: "Please enter a short message about how we can help." };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      phone,
      inquiryType: inquiryType as InquiryType,
      message,
      smsConsent,
    },
  };
}

export function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}
