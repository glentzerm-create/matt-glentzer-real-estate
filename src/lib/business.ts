export const BUSINESS = {
  agentName: "Matt Glentzer",
  brand: "RE/MAX Evolve",
  hashtag: "#GoWithGlentzer",
  entity: "Real Estate On Demand, LLC",
  license: "RB14048320",
  phoneDisplay: "(765) 215-1685",
  phoneTel: "+17652151685",
  email: "matt@gowithevolve.com",
  reviewsUrl: "https://g.page/r/CZ_CJNq46on4EBM/review",
  reviewsLabel: "Remax Evolve: Matt Glentzer",
  offices: [
    {
      name: "Portland Office",
      street: "216 N Meridian St",
      city: "Portland",
      state: "IN",
      zip: "47371",
    },
    {
      name: "Winchester Office",
      street: "112 S Meridian St",
      city: "Winchester",
      state: "IN",
      zip: "47394",
    },
  ],
  counties: ["Jay County", "Randolph County", "Delaware County"],
  communities: [
    "Portland",
    "Winchester",
    "Dunkirk",
    "Union City",
    "Muncie",
    "Redkey",
    "Albany",
  ],
} as const;

export const INQUIRY_TYPES = [
  "Buying",
  "Selling",
  "Home Valuation",
  "Land/Investment",
  "General Question",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const SMS_CONSENT_TEXT =
  "I agree to be contacted by Real Estate On Demand, LLC via call, email, and text for real estate services. To opt out, you can reply 'stop' at any time or reply 'help' for assistance. You can also click the unsubscribe link in the emails. Message and data rates may apply. Message frequency may vary. ";
