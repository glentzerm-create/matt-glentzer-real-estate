import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { sql } from "@/lib/db";
import { forwardToFollowUpBoss } from "@/lib/fub";
import { allowContactAttempt } from "@/lib/rate-limit";

export const runtime = "nodejs";

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  if (!allowContactAttempt(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "Please wait a few minutes before sending another message." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Please complete the form and try again." },
      { status: 400 },
    );
  }

  const validated = validateContact(body);
  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const { data } = validated;

  try {
    const inserted = await sql<{ id: string }>(
      `insert into contact_submissions
        (full_name, email, phone, inquiry_type, message, sms_consent)
       values ($1, $2, $3, $4, $5, $6)
       returning id`,
      [
        data.fullName,
        data.email,
        data.phone || null,
        data.inquiryType,
        data.message,
        data.smsConsent,
      ],
    );

    let forwarded = false;
    try {
      forwarded = await forwardToFollowUpBoss(data);
    } catch (error) {
      console.error("Follow Up Boss event forward error", error instanceof Error ? error.message : "unknown");
    }

    if (forwarded && inserted[0]?.id) {
      await sql("update contact_submissions set fub_forwarded = true where id = $1", [
        inserted[0].id,
      ]);
    }

    console.info("Contact inquiry received", {
      id: inserted[0]?.id ?? null,
      inquiryType: data.inquiryType,
      smsConsent: data.smsConsent,
      fubForwarded: forwarded,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your message was received. Matt Glentzer will follow up using the contact information you provided.",
    });
  } catch (error) {
    console.error("Contact inquiry could not be stored", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { ok: false, error: "We could not send your message just now. Please call or email instead." },
      { status: 500 },
    );
  }
}
