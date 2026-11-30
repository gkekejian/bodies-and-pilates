import Link from "next/link";
import { PROMO_BANNER_TEXT } from "@/lib/promos";

/**
 * Cyber Monday 2026 announcement bar, homepage only (rendered from
 * app/page.tsx). It sits at the very top of the page, above the header, and
 * scrolls away with the page.
 *
 * The layout is untouched: the bar is placed at the top of the document, and
 * the rule below gives the page matching top space only while the bar is
 * present. Fixed heights per breakpoint keep the space and the bar in step
 * (three lines on phones, two on tablets, one from 1024px).
 *
 * To remove after the sale: delete this file and lib/promos.ts, then the
 * PromoBanner import and render in app/page.tsx and the lines marked
 * "Cyber Monday promo" in components/sections/offer-card.tsx. Or revert the
 * PR's merge commit.
 */
const SPACE = [
  "body:has(#promo-banner){padding-top:4rem}",
  "@media (min-width:640px){body:has(#promo-banner){padding-top:3rem}}",
  "@media (min-width:1024px){body:has(#promo-banner){padding-top:2.5rem}}",
].join("");

export function PromoBanner() {
  return (
    <>
      <style>{SPACE}</style>
      <Link
        id="promo-banner"
        href="/pricing"
        className="absolute inset-x-0 top-0 z-[60] flex h-16 items-center justify-center overflow-hidden bg-theme-dark px-4 text-center font-sans text-[12px] font-medium leading-4 text-theme-cream underline-offset-4 transition-colors hover:bg-theme-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-theme-cream sm:h-12 sm:text-[13px] sm:leading-[18px] lg:h-10"
      >
        {PROMO_BANNER_TEXT}
      </Link>
    </>
  );
}
