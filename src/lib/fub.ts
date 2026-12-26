import { splitName, type ContactPayload } from "@/lib/contact";

const FUB_EVENTS_URL = "https://api.followupboss.com/v1/events";

export async function forwardToFollowUpBoss(payload: ContactPayload): Promise<boolean> {
  const apiKey = process.env.FUB_PERSONAL_API_KEY?.trim() ?? "";
  if (apiKey === "") {
    return false;
  }

  const { firstName, lastName } = splitName(payload.fullName);
  const smsStatus = payload.smsConsent
    ? "SMS opt-in: yes (visitor checked the optional consent box)"
    : "SMS opt-in: no (visitor left the optional consent box unchecked)";

  const body = {
    source: "Real Estate On Demand Website",
    system: "Real Estate On Demand Website",
    type: "General Inquiry",
    message: `${payload.message}\n\nInquiry type: ${payload.inquiryType}\n${smsStatus}`,
    description: `Website inquiry (${payload.inquiryType}). ${smsStatus}`,
    person: {
      firstName,
      lastName,
      emails: [{ value: payload.email }],
      ...(payload.phone ? { phones: [{ value: payload.phone }] } : {}),
      tags: payload.smsConsent ? ["Website SMS Opt-In"] : ["Website Inquiry"],
    },
  };

  const auth = Buffer.from(`${apiKey}:`).toString("base64");
  const response = await fetch(FUB_EVENTS_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok && response.status !== 204) {
    console.error("Follow Up Boss event forward failed", { status: response.status });
    return false;
  }

  return true;
}
