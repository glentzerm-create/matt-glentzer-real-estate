import Link from "next/link";
import { BUSINESS } from "@/lib/business";

const SERVICES = [
  {
    title: "Buying",
    body: "Guidance for first-time buyers, relocating households, and anyone looking for a home in Jay, Randolph, or Delaware County.",
  },
  {
    title: "Selling",
    body: "Listing support from pricing conversations through closing, with a local agent who knows these towns and townships.",
  },
  {
    title: "Land & Investment Properties",
    body: "Help with acreage, farm-related property, and investment opportunities across East Central Indiana.",
  },
  {
    title: "Local Market Guidance / Home Valuation",
    body: "A straightforward conversation about current local conditions and what your property may be worth in this market.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-wash border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-barn uppercase">
              {BUSINESS.hashtag}
            </p>
            <h1 className="font-serif mt-4 max-w-3xl text-4xl leading-tight text-navy sm:text-6xl">
              Local real estate help from Matt Glentzer
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">
              Solo agent with {BUSINESS.brand}, operating as {BUSINESS.entity}. Serving Jay,
              Randolph, and Delaware counties, including Portland, Winchester, Dunkirk, Union
              City, Muncie, Redkey, Albany, and surrounding communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-barn px-6 py-3 text-sm font-semibold text-white hover:bg-barn-dark"
              >
                Contact Matt
              </Link>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="rounded-full border border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-white"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
          <aside className="rounded-3xl border border-line bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">
              East Central Indiana
            </p>
            <ul className="mt-4 space-y-3 text-navy">
              {BUSINESS.counties.map((county) => (
                <li key={county} className="border-b border-line pb-3 last:border-0 last:pb-0">
                  {county}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-ink-soft">
              Portland, Winchester, Dunkirk, Union City, Muncie, Redkey, Albany, and
              surrounding communities.
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Indiana Real Estate License {BUSINESS.license}
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.18em] text-barn uppercase">Services</p>
        <h2 className="font-serif mt-2 text-3xl text-navy sm:text-4xl">How Matt can help</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article key={service.title} className="rounded-2xl border border-line bg-card p-6">
              <h3 className="font-serif text-2xl text-navy">{service.title}</h3>
              <p className="mt-3 leading-7 text-ink-soft">{service.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-barn uppercase">About Matt</p>
            <h2 className="font-serif mt-2 text-3xl text-navy sm:text-4xl">
              A solo agent with local roots
            </h2>
            <div className="mt-5 space-y-4 leading-7 text-ink-soft">
              <p>
                Matt Glentzer is a solo real estate agent with {BUSINESS.brand}. He began selling
                real estate in 2012 and became a licensed auctioneer in 2017 so he could better
                serve clients with real estate and personal property at public auction.
              </p>
              <p>
                He attended Ball State and Ivy Tech, has lived in Muncie, Winchester, and now
                Portland, and works with buyers, sellers, and investors across Jay, Randolph, and
                Delaware counties. He is involved with Rotary, United Way, and the Chamber of
                Commerce.
              </p>
              <p>
                {BUSINESS.entity} · Indiana Real Estate License {BUSINESS.license}
              </p>
            </div>
            <a
              href={BUSINESS.reviewsUrl}
              className="mt-6 inline-flex text-sm font-semibold text-barn hover:text-barn-dark"
              rel="noreferrer"
              target="_blank"
            >
              Read Google reviews for {BUSINESS.reviewsLabel}
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-card p-6">
            <h3 className="font-serif text-2xl text-navy">Offices and contact</h3>
            <div className="mt-5 space-y-4 text-sm leading-6 text-ink-soft">
              {BUSINESS.offices.map((office) => (
                <p key={office.name}>
                  <span className="block font-semibold text-navy">{office.name}</span>
                  {office.street}
                  <br />
                  {office.city}, {office.state} {office.zip}
                </p>
              ))}
              <p>
                <span className="block font-semibold text-navy">Phone</span>
                <a href={`tel:${BUSINESS.phoneTel}`} className="text-barn">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="block font-semibold text-navy">Email</span>
                <a href={`mailto:${BUSINESS.email}`} className="text-barn">
                  {BUSINESS.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-navy px-6 py-10 text-white sm:px-10">
          <h2 className="font-serif text-3xl sm:text-4xl">Ready to talk about a move?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#e6dccb]">
            Send a note through the contact form, call {BUSINESS.phoneDisplay}, or email{" "}
            {BUSINESS.email}. Texting is optional and only used if you choose to opt in.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-deep hover:bg-[#d4b57a]"
          >
            Go to the contact page
          </Link>
        </div>
      </section>
    </>
  );
}
