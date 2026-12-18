import { BicepsFlexed, Heart, MessageCircle, RefreshCw, Target } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { PageHero } from "@/components/sections/section-heading";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { MEDIA } from "@/lib/media";

/**
 * Our Philosophy (net-new, owner's "Bodies and Pilates_Website Copy_12/2026",
 * Modules 1 to 5), copy word for word.
 */
export const metadata = pageMetadata({
  title: "Our Philosophy | Classical-Inspired Pilates in North Hollywood",
  description:
    "Bodies and Pilates is an independent, woman-owned Pilates studio in North Hollywood rooted in precise form and intentional movement. First class $25.",
  path: "/our-philosophy",
});

const breadcrumb = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Our Philosophy", path: "/our-philosophy" },
]);

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const h2 = "font-serif text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem]";
const body = "font-sans text-[17px] leading-[1.75] sm:text-lg";

const METHOD = [
  {
    icon: Heart,
    lead: "Real-life movement",
    text: "We train flexion, rotation, extension, and full ranges of motion. How you move in the studio carries over outside of it.",
  },
  {
    icon: BicepsFlexed,
    lead: "Full-body strengthening",
    text: "Expect a challenging, deeply satisfying workout that isolates and fatigues every major muscle group (with extra love to those that need it) for maximum results.",
  },
  {
    icon: MessageCircle,
    lead: "Postural awareness",
    text: "Instructors look at how your unique body actually moves and offer targeted guidance to bring you into balance.",
  },
  {
    icon: Target,
    lead: "Hands-on precision",
    text: "Small adjustments make a huge difference. Attentive cues make things as safe and effective as possible.",
  },
  {
    icon: RefreshCw,
    lead: "Holistic journey",
    text: "Reformer, chair, and mat classes keep your body guessing for a more comprehensive and effective practice.",
  },
];

export default function OurPhilosophyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />

      {/* Module 1. Hero: full-width studio photo with the text on it. */}
      <PageHero
        eyebrow="Our Philosophy"
        title="Pilates with Purpose"
        subtitle="Workouts that actually work for you."
        banner={MEDIA.studioLogoWall}
        focus="object-[50%_45%]"
        tone="dark"
      />

      {/* Module 2. Our Roots: text only, centered. */}
      <section aria-labelledby="roots-heading" className="bg-theme-cream text-theme-dark">
        <div className={`${wrap} py-24 text-center sm:py-32`}>
          <h2 id="roots-heading" className={h2}>
            Our Roots
          </h2>
          <div className={`${body} mx-auto mt-10 max-w-[46rem] space-y-6`}>
            <p>
              Bodies and Pilates is an independent, woman-owned Pilates studio in North Hollywood. We opened our doors in
              2024 with a desire to share the true essence of Pilates the way it was originally meant to be practiced:
              rooted in precise form and intentional movement that carries over into everyday life.
            </p>
            <p>
              We honor the essentials of classical Pilates, adapting them for small group classes and modern times to keep
              things fresh, engaging, and challenging in all the right ways. This approach to the method is the key to
              building a consistent practice that fuels continual progress.
            </p>
            <p>
              When you train for real strength, clean form, mobility, balance, and alignment, you also build long, lean
              muscles and a sculpted, capable physique.
            </p>
            <p>We&rsquo;re proud to share the magic of this practice to help people feel empowered in body, mind, and spirit.</p>
          </div>
        </div>
      </section>

      {/* Module 3. Pull quote: centered, set at the H1 size (the page keeps one H1). */}
      <section aria-label="Joseph Pilates quote" className="bg-theme-dark text-theme-cream">
        <figure className={`${wrap} py-24 text-center sm:py-32`}>
          <blockquote className="mx-auto max-w-[22ch] font-serif text-5xl font-semibold leading-[1.05] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
            &ldquo;You are only as young as your spine is flexible.&rdquo;
          </blockquote>
          <figcaption className="smallcaps mt-8 text-base text-theme-sand">Joseph Pilates</figcaption>
        </figure>
      </section>

      {/* Module 4. Our Method: centered, an icon with each point. */}
      <section aria-labelledby="method-heading" className="bg-theme-white text-theme-dark">
        <div className={`${wrap} py-24 text-center sm:py-32`}>
          <h2 id="method-heading" className={h2}>
            Our Method
          </h2>
          <ul className="mx-auto mt-14 flex max-w-[64rem] flex-wrap justify-center gap-x-10 gap-y-12">
            {METHOD.map(({ icon: Icon, lead, text }) => (
              <li key={lead} className="flex w-full flex-col items-center sm:w-[calc(50%-1.25rem)] lg:w-[calc((100%-5rem)/3)]">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-theme-cream text-theme-brown">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <p className={`${body} mt-5`}>
                  <strong className="block font-serif text-2xl font-semibold leading-tight">{lead}:</strong>
                  <span className="mt-2 block">{text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Module 5. Intro offer: full-width banner. */}
      <section aria-labelledby="feel-heading" className="bg-theme-tan text-theme-dark">
        <div className={`${wrap} py-24 text-center sm:py-32`}>
          <h2 id="feel-heading" className={h2}>
            Feel the Difference
          </h2>
          <p className="mx-auto mt-8 max-w-[44rem] font-serif text-[1.375rem] font-light leading-[1.45] sm:text-[1.75rem]">
            Come experience our approach firsthand with your first class for $25 or 1 week of unlimited classes for $105.
          </p>
          <div className="mt-10">
            <CtaLink href="/intro-offer" variant="fill-dark">
              Claim Intro Offer
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
