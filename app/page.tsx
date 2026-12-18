import Link from "next/link";
import { CtaLink } from "@/components/ui/cta-link";
import { MediaPhoto } from "@/components/ui/media";
import { HeroVideo } from "@/components/ui/hero-video";
import { PromoBanner } from "@/components/sections/promo-banner"; // Cyber Monday promo (remove after the sale)
import { CardCarousel, TextCarousel } from "@/components/sections/card-carousel";
import { InstagramIcon } from "@/components/layout/footer";
import { Testimonials } from "@/components/sections/testimonials";
import { BleedSplit } from "@/components/sections/bleed-split";
import { pageMetadata } from "@/lib/metadata";
import { HERO_VIDEO, MEDIA, present, type PhotoMedia } from "@/lib/media";
import { EXPERIENCE_CLASSES } from "@/lib/classes";
import { HOME_PAGE_TESTIMONIALS } from "@/lib/testimonials";
import { INSTAGRAM } from "@/lib/site";

/**
 * Home, rebuilt from the owner's "Bodies and Pilates_Website Copy_12/2026"
 * (Modules 1 to 11). All copy is hers, word for word; the only edit is house
 * style (no em dashes). Every photo is the studio's own and none repeats on
 * this page.
 */
export const metadata = pageMetadata({
  title: "Bodies and Pilates | Boutique Reformer Pilates in North Hollywood",
  description:
    "Every class is capped at 7 people on Merrithew reformers. A small-group Pilates studio in North Hollywood, rated 4.9 on ClassPass. Your first class is $25.",
  path: "/",
});

// One frame for the whole page: a 1240px column with equal 20px/32px margins.
const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const h2 = "font-serif text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem]";
const h3 = "font-serif text-[2.25rem] font-semibold leading-[1] tracking-[-0.015em] lg:text-[2.75rem]";
const body = "font-sans text-[17px] leading-[1.65] sm:text-lg";

/** Module 4 card photos, keyed by EXPERIENCE_CLASSES id. Mat Work has no mat photo yet (see the report). */
const CARD_PHOTO: Record<string, PhotoMedia | null> = {
  "pilates-classics": MEDIA.classPlankWide,
  "fusion-sculpt": MEDIA.studioLogoWallChair,
  "bp-signature-flow": MEDIA.classKneelingLegPress,
  "athletic-sculpt": MEDIA.classPlankRow,
  "stretch-and-restore": MEDIA.mermaidStretch,
  "mat-work": MEDIA.supineBridge,
};

const BENEFITS = ["Strength", "Sculpt", "Tone", "Control", "Flexibility", "Mobility", "Alignment", "Balance", "Injury Prevention"];

const COMMUNITY = [
  "Runners",
  "Athletes",
  "Complete Beginners",
  "Lifters",
  "Yogis",
  "Active Seniors",
  "Dancers",
  "Experienced Practitioners",
  "Pregnant/Postpartum Mothers",
  "Casual Gymgoers",
  "Desk Workers",
  "Everyone in Between",
];

const SPACE = [
  "A tranquil, airy environment to help you connect to your body, mind, and breath.",
  "Industry-leading Merrithew reformers, Stability chairs, and a wide range of props.",
  "Located in North Hollywood near Toluca Lake, Studio City, Burbank, Valley Village, and Van Nuys.",
  "Accessible to anyone who wants to practice Pilates in the Valley.",
];

/** A run of words split by thin rules, as the copy sets them ("Strength | Sculpt | Tone"). */
function PipeList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-x-3 whitespace-nowrap">
          {item}
          {i < items.length - 1 && (
            <span aria-hidden="true" className="opacity-50">
              |
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

// Let's Be Friends: real studio photos, each linking to the account.
const friends = present([
  MEDIA.receptionWall,
  MEDIA.matchaCup,
  MEDIA.sunglassesPose,
  MEDIA.gripSocksFlatLay,
  MEDIA.entryBench,
  MEDIA.artisticPose,
]);

export default function HomePage() {
  return (
    <>
      {/* Cyber Monday promo (remove after the sale): the announcement bar above the header. */}
      <PromoBanner />

      {/* Module 1. Hero: the owners' studio footage, complete and uncut, as a
          muted loop under a flat dark scrim, with the copy set on it. */}
      <section
        data-hero
        className="relative isolate -mt-[var(--header-h)] flex min-h-[40rem] items-end overflow-hidden bg-theme-dark text-white sm:min-h-[46rem] lg:min-h-[max(46rem,92vh)] portrait:min-h-[min(80svh,32rem)] sm:portrait:min-h-[min(80svh,40rem)] lg:portrait:min-h-[min(80svh,46rem)]"
      >
        <HeroVideo poster={HERO_VIDEO.poster} sources={HERO_VIDEO.sources} />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-theme-dark/50" />
        <div className={`${wrap} banner-text pb-24 pt-[calc(var(--header-h)+5rem)] sm:pb-20 portrait:pb-14 portrait:pt-[calc(var(--header-h)+2rem)]`}>
          <h1 className="max-w-[16ch] font-serif text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.025em] sm:text-7xl lg:text-[6rem]">
            Real Pilates. Real People. Real Progress.
          </h1>
          <p className="mt-6 max-w-[44rem] font-sans text-lg font-medium leading-[1.55] sm:text-xl">
            Intentional, form-first Pilates in North Hollywood featuring small classes and private sessions using the
            reformer, Stability chair, mat, and more.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CtaLink href="/intro-offer" variant="fill-cream">
              Claim Intro Offer
            </CtaLink>
            <CtaLink href="/schedule" variant="fill-dark">
              View Schedule
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Module 2. Elevator pitch: full-width text. */}
      <section aria-labelledby="pitch-heading" className="bg-theme-dark text-theme-cream">
        <div className={`${wrap} py-24 sm:py-32`}>
          <h2 id="pitch-heading" className={`${h2} max-w-[18ch]`}>
            Classical Pilates Techniques, Made Modern
          </h2>
          <p className="mt-8 max-w-[58rem] font-serif text-[1.375rem] font-light leading-[1.45] sm:text-[1.75rem]">
            Our workouts blend time-tested principles, contemporary movements, and hands-on guidance for results you can
            see and feel.
          </p>
          <PipeList items={BENEFITS} className="mt-10 font-accent text-lg text-theme-sand sm:text-xl" />
          <p className={`${body} mt-10 max-w-[44rem]`}>
            Come as you are. All bodies, experience levels, and fitness goals are welcome in our North Hollywood Pilates
            studio.
          </p>
          <div className="mt-10">
            <CtaLink href="/our-philosophy" variant="fill-cream">
              Learn More
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Module 3. Offerings: three columns with images. */}
      <section aria-labelledby="services-heading" className="bg-theme-cream text-theme-dark">
        <div className={`${wrap} py-24 sm:py-32`}>
          <h2 id="services-heading" className={h2}>
            Our Services
          </h2>
          <div className="mt-14 grid gap-16 md:grid-cols-3 md:gap-8 lg:gap-12">
            <article aria-labelledby="group-classes-heading" className="flex flex-col">
              <MediaPhoto media={MEDIA.classInSession} aspectClassName="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 400px" />
              <h3 id="group-classes-heading" className={`${h3} mt-8`}>
                Small Group Reformer &amp; Mat Classes
              </h3>
              <p className={`${body} mt-4`}>
                Instructors guide up to 7 people through intentionally programmed, high-intensity/low-impact workouts.
                Flexible membership options, no commitment required.
              </p>
              <div className="mt-auto pt-8">
                <CtaLink href="/schedule" variant="fill-dark">
                  Book Now
                </CtaLink>
              </div>
            </article>

            <article aria-labelledby="private-sessions-heading" className="flex flex-col">
              <MediaPhoto
                media={MEDIA.handsOnCorrection}
                aspectClassName="aspect-[4/3]"
                imgClassName="object-[70%_50%]"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <h3 id="private-sessions-heading" className={`${h3} mt-8`}>
                Private Sessions
              </h3>
              <p className={`${body} mt-4`}>
                Working with an injury or restriction, have specific goals, or just want the studio to yourself? Enjoy a
                one-on-one class built around your body.
              </p>
              <div className="mt-auto pt-8">
                <CtaLink href="/classes#private-duets" variant="fill-dark">
                  Learn More
                </CtaLink>
              </div>
            </article>

            <article aria-labelledby="studio-rental-heading" className="flex flex-col">
              <MediaPhoto
                media={MEDIA.studioEmptyRoom}
                aspectClassName="aspect-[4/3]"
                imgClassName="object-[50%_60%]"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <h3 id="studio-rental-heading" className={`${h3} mt-8`}>
                Studio Rentals
              </h3>
              <p className={`${body} mt-4`}>
                Celebrate your next birthday, bachelorette, or special event with us. The guest list, playlist, and
                intensity level are all up to you.
              </p>
              <div className="mt-auto pt-8">
                <CtaLink href="/contact" variant="fill-dark">
                  Plan Your Event
                </CtaLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Module 4. Classes: carousel cards with images. Each card opens that
          class on Classes & Experiences; Mat Work has no Mindbody booking yet. */}
      <section aria-labelledby="classes-heading" className="overflow-hidden bg-theme-white text-theme-dark">
        <div className={`${wrap} py-24 sm:py-32 lg:py-40`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="classes-heading" className={`${h2} lg:col-span-6`}>
              Dynamic Classes for All
            </h2>
            <p className={`${body} lg:col-span-5 lg:col-start-8`}>
              Classes incorporate a range of equipment and exercises to meet where you&rsquo;re at and give you what you
              need.
            </p>
          </div>
          <div className="mt-12">
            <CardCarousel label="classes">
              {EXPERIENCE_CLASSES.map((c) => (
                <Link
                  key={c.id}
                  href={`/classes#${c.id}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-dark focus-visible:ring-offset-4"
                >
                  <div className="overflow-hidden">
                    <MediaPhoto
                      media={CARD_PHOTO[c.id] ?? null}
                      aspectClassName="aspect-[4/5]"
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 380px"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[1.75rem] font-semibold leading-tight tracking-[-0.01em] text-theme-dark group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {c.name}
                  </h3>
                </Link>
              ))}
            </CardCarousel>
          </div>
          <div className="mt-12">
            <CtaLink href="/classes" variant="fill-dark">
              Explore Classes
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Module 5. Intro offer highlight: two pricing cards, centered. Prices
          are the owner's copy and match lib/pricing.ts (frozen). */}
      <section aria-labelledby="intro-offers-heading" className="bg-theme-tan text-theme-ink">
        <div className={`${wrap} py-24 text-center sm:py-32`}>
          <h2 id="intro-offers-heading" className={`${h2} text-theme-dark`}>
            Intro Offers
          </h2>
          <div className="mx-auto mt-14 grid max-w-[52rem] gap-6 sm:grid-cols-2">
            {[
              { id: "first-class-offer", title: "First Class for $25", text: "Get a taste for the studio experience.", cta: "Book Your Class" },
              {
                id: "intro-week-offer",
                title: "1 Week Unlimited for $105",
                text: "Try different class types and instructors to find your flow.",
                cta: "Get Started",
              },
            ].map((o) => (
              <article key={o.id} aria-labelledby={o.id} className="flex flex-col items-center bg-theme-cream px-6 py-10 text-theme-dark sm:px-8">
                <h3 id={o.id} className="font-serif text-[2rem] font-semibold leading-[1.05] tracking-[-0.01em] sm:text-[2.25rem]">
                  {o.title}
                </h3>
                <p className={`${body} mt-4`}>{o.text}</p>
                <div className="mt-auto pt-8">
                  <CtaLink href="/pricing" variant="fill-dark">
                    {o.cta}
                  </CtaLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Module 6. Community: full-width text. */}
      <section aria-labelledby="community-heading" className="bg-theme-dark text-theme-cream">
        <div className={`${wrap} py-24 sm:py-32`}>
          <h2 id="community-heading" className={h2}>
            Warm &amp; Welcoming
          </h2>
          <p className="mt-8 max-w-[52rem] font-serif text-[1.375rem] font-light leading-[1.45] sm:text-[1.75rem]">
            A judgment-free environment where anyone can feel comfortable progressing while connecting with others.
          </p>
          <p className={`${body} mt-10`}>In the studio, you&rsquo;ll find:</p>
          <PipeList items={COMMUNITY} className="mt-4 max-w-[60rem] font-accent text-lg text-theme-sand sm:text-xl" />
        </div>
      </section>

      {/* Module 7. Testimonials: the existing reviews section, its fonts and
          colors kept, with the four Google reviews first and a studio photo in
          place of the old stock image. */}
      <Testimonials items={HOME_PAGE_TESTIMONIALS} photo={MEDIA.cueingWithMic} />

      {/* Module 8. Philosophy: image left, text right. */}
      <section aria-labelledby="philosophy-heading" className="bg-theme-white text-theme-dark">
        <BleedSplit side="left" media={MEDIA.standingSplit} imgClassName="object-[50%_40%]">
          <h2 id="philosophy-heading" className={h2}>
            Our Philosophy
          </h2>
          <p className={`${body} mt-6`}>
            True Pilates, and its countless benefits, should be available to everyone. Carrying forward the precision and
            purpose behind classical principles, we build strength, mobility, alignment, flexibility, and balance that go
            beyond your average workout.
          </p>
          <div className="mt-9">
            <CtaLink href="/our-philosophy" variant="fill-dark">
              Learn More
            </CtaLink>
          </div>
        </BleedSplit>
      </section>

      {/* Module 9. Environment: the widest view of the room, a text carousel beside it. */}
      <section aria-labelledby="space-heading" className="bg-theme-tan text-theme-dark">
        <BleedSplit side="left" media={MEDIA.studioBrightRows} imgClassName="object-[50%_62%]">
          <h2 id="space-heading" className={h2}>
            Our Space
          </h2>
          <div className="mt-8">
            <TextCarousel items={SPACE} label="note about our space" />
          </div>
        </BleedSplit>
      </section>

      {/* Module 10. Intro offer anchor: full-width banner. */}
      <section aria-labelledby="start-strong-heading" className="bg-theme-cream text-theme-dark">
        <div className={`${wrap} py-24 text-center sm:py-32`}>
          <h2 id="start-strong-heading" className={h2}>
            Start Strong
          </h2>
          <p className="mx-auto mt-8 max-w-[44rem] font-serif text-[1.375rem] font-light leading-[1.45] sm:text-[1.75rem]">
            Try a single class for only $25, or dive deeper with 1 week of unlimited classes for $105.
          </p>
          <div className="mt-10">
            <CtaLink href="/intro-offer" variant="fill-dark">
              Get Started
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Module 11. Instagram callout: the existing Let's Be Friends module, unchanged. */}
      <section aria-labelledby="friends-heading" className="relative isolate overflow-hidden bg-theme-dark pb-16 pt-14 text-white sm:pb-20 sm:pt-16">
        {MEDIA.studioLogoWall && (
          <>
            <MediaPhoto
              media={MEDIA.studioLogoWall}
              sizes="100vw"
              aspectClassName=""
              className="absolute inset-0 -z-20 h-full w-full"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-theme-dark/80" />
          </>
        )}
        <div className="banner-text px-4 text-center">
          <h2 id="friends-heading" className="font-serif text-5xl font-semibold tracking-[-0.015em] sm:text-6xl lg:text-[4.25rem]">
            Let&apos;s Be Friends
          </h2>
          <a
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex flex-col items-center gap-2 py-1 font-serif text-2xl font-light text-white/90 underline-offset-4 hover:underline"
          >
            <InstagramIcon className="size-8 text-theme-sand" />
            {INSTAGRAM.handle}
          </a>
        </div>
        {friends.length > 0 && (
          <ul className="mt-8 grid grid-cols-2 gap-3 px-3 sm:grid-cols-3 lg:grid-cols-6">
            {friends.map((m) => (
              <li key={m.file}>
                <a
                  href={INSTAGRAM.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.alt}. See more on Instagram`}
                  className="block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MediaPhoto media={m} aspectClassName="aspect-square" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
