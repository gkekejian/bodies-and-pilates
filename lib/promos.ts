import { priceOf } from "@/lib/pricing";

/**
 * Cyber Monday 2026 promo codes (owner request, November 30, 2026). Display
 * only: Mindbody applies the discount at checkout when the code is entered,
 * and lib/pricing.ts keeps the regular prices. Remove after the sale with
 * components/sections/promo-banner.tsx (see that file).
 *
 * The promo figures are worked out from the regular prices, and the build
 * fails if they stop matching the owners' published numbers.
 */
const dollars = (price: string) => Number(price.replace(/[^0-9.]/g, ""));
const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export const PROMO_BANNER_TEXT =
  "Cyber Monday: $100 off the 10-Class Pack with code 10PACK, and 20% off memberships for 3 months with code THANKS20.";

export interface Promo {
  /** Short label for the card's top strip. */
  badge?: string;
  /** One line under the price. */
  line: string;
}

const pack10 = dollars(priceOf("pack-10")) - 100;
const membership = (id: string) => {
  const regular = dollars(priceOf(id));
  return `Cyber Monday: ${money(regular * 0.8)}/mo for your first 3 months with code THANKS20, then ${money(regular)}/mo`;
};

/** Promo copy by offer id (lib/pricing.ts). Offers not listed show no promo. */
export const PROMOS: Record<string, Promo> = {
  // A no-break space keeps "$100 OFF" together when the badge wraps on phones.
  "pack-10": { badge: "CYBER MONDAY: $100\u00a0OFF", line: `Pay ${money(pack10)} with code 10PACK` },
  "membership-5": { line: membership("membership-5") },
  "membership-8": { line: membership("membership-8") },
  "membership-12": { line: membership("membership-12") },
  "membership-unlimited": { line: membership("membership-unlimited") },
};

// The owners' numbers for this sale. If a regular price changes, fix the promo
// (or end it) rather than publish a code price Mindbody will not charge.
const EXPECTED: Record<string, string> = {
  "pack-10": "Pay $200 with code 10PACK",
  "membership-5": "Cyber Monday: $104/mo for your first 3 months with code THANKS20, then $130/mo",
  "membership-8": "Cyber Monday: $136/mo for your first 3 months with code THANKS20, then $170/mo",
  "membership-12": "Cyber Monday: $176/mo for your first 3 months with code THANKS20, then $220/mo",
  "membership-unlimited": "Cyber Monday: $224/mo for your first 3 months with code THANKS20, then $280/mo",
};
for (const [id, line] of Object.entries(EXPECTED)) {
  if (PROMOS[id]?.line !== line) throw new Error(`Promo drift on ${id}: "${PROMOS[id]?.line}" should be "${line}".`);
}
