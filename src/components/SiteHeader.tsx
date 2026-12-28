import Link from "next/link";
import { BUSINESS } from "@/lib/business";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="min-w-0">
          <p className="font-serif text-lg leading-tight text-navy sm:text-xl">
            {BUSINESS.agentName}
          </p>
          <p className="text-xs tracking-[0.12em] text-ink-soft uppercase sm:tracking-[0.16em]">
            <span className="sm:hidden">{BUSINESS.brand}</span>
            <span className="hidden sm:inline">
              {BUSINESS.brand} · {BUSINESS.hashtag}
            </span>
          </p>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-navy md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-barn">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="shrink-0 whitespace-nowrap rounded-full bg-navy px-3 py-2 text-sm font-semibold text-white hover:bg-navy-deep sm:px-4"
        >
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
        </a>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-line/70 px-4 py-2 text-sm text-navy md:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-barn">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
