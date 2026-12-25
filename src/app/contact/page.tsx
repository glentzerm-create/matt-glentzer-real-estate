import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Matt Glentzer of Real Estate On Demand, LLC and RE/MAX Evolve for real estate help in East Central Indiana.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-semibold tracking-[0.18em] text-barn uppercase">Contact</p>
        <h1 className="font-serif mt-2 text-4xl text-navy">Talk with Matt Glentzer</h1>
        <p className="mt-4 leading-7 text-ink-soft">
          Use the form to ask about buying, selling, a home valuation, land, or a general
          question. Phone is optional. Texting consent is optional and is never required to
          send this form.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-6 text-ink-soft">
          <p>
            <span className="block font-semibold text-navy">{BUSINESS.entity}</span>
            {BUSINESS.brand} · {BUSINESS.hashtag}
            <br />
            Indiana Real Estate License {BUSINESS.license}
          </p>
          <p>
            <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold text-barn">
              {BUSINESS.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-barn">
              {BUSINESS.email}
            </a>
          </p>
          {BUSINESS.offices.map((office) => (
            <p key={office.name}>
              <span className="block font-semibold text-navy">{office.name}</span>
              {office.street}, {office.city}, {office.state} {office.zip}
            </p>
          ))}
        </div>
      </div>
      <div className="rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <ContactForm />
      </div>
    </div>
  );
}
