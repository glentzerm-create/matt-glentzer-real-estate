import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-navy-deep text-[#f4efe6]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{BUSINESS.agentName}</p>
          <p className="mt-1 text-sm text-[#d9cfc0]">
            {BUSINESS.brand} · {BUSINESS.hashtag}
          </p>
          <p className="mt-3 text-sm leading-6 text-[#d9cfc0]">
            {BUSINESS.entity}
            <br />
            Indiana Real Estate License {BUSINESS.license}
          </p>
        </div>
        <div className="text-sm leading-6 text-[#d9cfc0]">
          {BUSINESS.offices.map((office) => (
            <p key={office.name} className="mb-3">
              <span className="block font-semibold text-white">{office.name}</span>
              {office.street}
              <br />
              {office.city}, {office.state} {office.zip}
            </p>
          ))}
        </div>
        <div className="text-sm leading-7">
          <p>
            <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-wheat">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-wheat">
              {BUSINESS.email}
            </a>
          </p>
          <p className="mt-4 flex flex-col gap-1">
            <Link href="/contact" className="hover:text-wheat">
              Contact
            </Link>
            <Link href="/privacy-policy" className="hover:text-wheat">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-wheat">
              Terms
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#cbbfae]">
        © {new Date().getFullYear()} {BUSINESS.entity}. Serving Jay, Randolph, and Delaware
        counties in East Central Indiana.
      </div>
    </footer>
  );
}
