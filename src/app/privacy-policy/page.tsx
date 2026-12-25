import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Real Estate On Demand, LLC, including SMS and mobile information practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.18em] text-barn uppercase">Legal</p>
      <h1 className="font-serif mt-2 text-4xl text-navy">Privacy Policy</h1>
      <p className="mt-3 text-sm text-ink-soft">Last updated: December 25, 2026</p>

      <div className="mt-8 space-y-6 leading-7 text-ink-soft">
        <p>
          This Privacy Policy describes how {BUSINESS.entity} (“we,” “us,” or “our”), doing
          business with {BUSINESS.agentName} of {BUSINESS.brand}, collects, uses, and shares
          information when you visit this website or contact us about real estate services.
        </p>

        <section>
          <h2 className="font-serif text-2xl text-navy">Information we collect</h2>
          <p className="mt-3">
            We collect information you choose to provide, including your full name, email
            address, optional phone number, inquiry type, message, and whether you opted in to
            calls, email, and text messages. We may also collect basic technical information
            such as browser type and pages visited to keep the site working.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">How we use information</h2>
          <p className="mt-3">
            We use this information to provide real estate services and to respond to inquiries
            about buying, selling, home valuation, land, investment property, and related
            questions. If you opt in, we may also contact you by phone call, email, or text
            message about those real estate services.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">Sharing of information</h2>
          <p className="mt-3">
            We do not sell phone numbers. Data will not be sold or shared with third parties
            for marketing or promotional purposes. We may share information with service
            providers who help us operate this website or our customer relationship tools,
            solely so they can perform services for us. Those providers are not permitted to
            use your information for their own marketing.
          </p>
          <p className="mt-3 font-medium text-ink">
            No mobile information will be shared with third parties/affiliates for
            marketing/promotional purposes. All the above categories exclude text messaging
            originator opt-in data and consent; this information will not be shared with any
            third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">SMS messaging</h2>
          <p className="mt-3">
            If you opt in on our contact form, {BUSINESS.entity} may send text messages about
            real estate services, including replies to your inquiry, appointment coordination,
            and related follow-up. Message frequency may vary. Message and data rates may
            apply.
          </p>
          <p className="mt-3">
            You can cancel SMS messages at any time by replying STOP. After you send STOP, we
            will confirm that you have been unsubscribed and you will no longer receive text
            messages from us. Reply HELP for assistance. You can also email {BUSINESS.email}{" "}
            for help. Consent to receive text messages is not a condition of purchase or of
            submitting the contact form.
          </p>
          <p className="mt-3">
            Carriers are not liable for delayed or undelivered messages. If you have questions
            about your text or data plan, contact your wireless provider.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">Email</h2>
          <p className="mt-3">
            If we send email, you can use the unsubscribe link in those emails to opt out of
            marketing email. You may still receive messages needed to respond to a request you
            made.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">Contact</h2>
          <p className="mt-3">
            Questions about this Privacy Policy or your information can be sent to{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-barn">
              {BUSINESS.email}
            </a>
            , or by mail to {BUSINESS.entity}, {BUSINESS.offices[0].street},{" "}
            {BUSINESS.offices[0].city}, {BUSINESS.offices[0].state} {BUSINESS.offices[0].zip}.
            Phone: {BUSINESS.phoneDisplay}.
          </p>
        </section>
      </div>
    </article>
  );
}
