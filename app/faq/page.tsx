import { PageHero } from "@/components/sections/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { FAQS, FAQ_CATEGORIES, faqPageSchema } from "@/lib/faqs";
import { STOCK } from "@/lib/media";

export const metadata = pageMetadata({
  title: "Pilates FAQs | Bodies and Pilates North Hollywood",
  description:
    "New to reformer Pilates? Answers on pricing, what to wear, grip socks, parking, cancellations, and your first visit to our North Hollywood studio.",
  path: "/faq",
});

const breadcrumb = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
]);

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPageSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />

      <PageHero display="FAQs" title="Pilates Questions, Answered" banner={STOCK.groupSideBend} tone="dark" />

      {/* faqs-top.png: the dark accordion straight under the banner, then the
          dark footer, as on the old page. Grouped under the owner's five
          categories (Website Copy, December 2026). */}
      <section aria-label="Frequently asked questions" className="bg-theme-dark pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="mx-auto max-w-[860px] space-y-14 px-4 sm:space-y-16 sm:px-6">
          {FAQ_CATEGORIES.map((category, i) => {
            const faqs = FAQS.filter((faq) => faq.category === category && faq.answer);
            if (faqs.length === 0) return null;
            const id = `faq-group-${i + 1}`;
            return (
              <section key={category} aria-labelledby={id}>
                <h2 id={id} className="smallcaps mb-4 text-base text-theme-sand sm:text-lg">
                  {category}
                </h2>
                <FaqAccordion faqs={faqs} />
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
