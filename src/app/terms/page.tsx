import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of Use and SMS Messaging Terms for Real Estate On Demand, LLC.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.18em] text-barn uppercase">Legal</p>
      <h1 className="font-serif mt-2 text-4xl text-navy">Terms & Conditions</h1>
      <p className="mt-3 text-sm text-ink-soft">Last updated: December 25, 2026</p>

      <div className="mt-8 space-y-6 leading-7 text-ink-soft">
        <section>
          <h2 className="font-serif text-2xl text-navy">Terms of Use</h2>
          <p className="mt-3">
            These Terms govern your use of the website operated by {BUSINESS.entity} for{" "}
            {BUSINESS.agentName} of {BUSINESS.brand}. By using this site, you agree to these
            Terms. If you do not agree, please do not use the site.
          </p>
          <p className="mt-3">
            The site provides general information about real estate services in Jay, Randolph,
            and Delaware counties in East Central Indiana. It does not create an agency
            relationship by itself. Property availability, pricing, and market conditions can
            change. Nothing on this site is a listing, appraisal, or guarantee of results.
          </p>
          <p className="mt-3">
            You agree to provide accurate information when you contact us and to use the site
            only for lawful purposes. We may update these Terms by posting a revised version
            on this page.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">SMS Messaging Terms</h2>
          <p className="mt-3">
            {BUSINESS.entity} may send SMS messages if you provide a phone number, for real
            estate services such as responding to inquiries, confirming appointments, sending
            reminders, and notifying clients of schedule updates or important changes.
          </p>
          <ol className="mt-3 list-decimal space-y-3 pl-5">
            <li>
              You can cancel the SMS service at any time. Just text STOP. After you send the
              SMS message STOP, we will send an SMS message to confirm that you have been
              unsubscribed. After this, you will no longer receive SMS messages from us. If
              you want to join again, just sign up as you did the first time, and we will
              start sending SMS messages to you again.
            </li>
            <li>
              If you are experiencing issues with the messaging program, reply HELP for more
              assistance, or get help directly at {BUSINESS.email}.
            </li>
            <li>Carriers are not liable for delayed or undelivered messages.</li>
            <li>
              Message and data rates may apply for any messages sent to you from us and to us
              from you. Message frequency may vary. If you have questions about your text plan
              or data plan, contact your wireless provider.
            </li>
            <li>
              Consent to receive text messages is optional and is not required to submit the
              contact form or to buy or sell real estate.
            </li>
          </ol>
          <p className="mt-3">
            For privacy questions, please read our{" "}
            <Link href="/privacy-policy" className="font-semibold text-barn underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-navy">Contact</h2>
          <p className="mt-3">
            {BUSINESS.entity}
            <br />
            {BUSINESS.offices[0].street}, {BUSINESS.offices[0].city}, {BUSINESS.offices[0].state}{" "}
            {BUSINESS.offices[0].zip}
            <br />
            {BUSINESS.phoneDisplay}
            <br />
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-barn">
              {BUSINESS.email}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
