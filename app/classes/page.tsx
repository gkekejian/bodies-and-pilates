import Link from "next/link";
import { CtaLink } from "@/components/ui/cta-link";
import { MediaPhoto } from "@/components/ui/media";
import { PageHero } from "@/components/sections/section-heading";
import { BleedSplit } from "@/components/sections/bleed-split";
import { CardCarousel } from "@/components/sections/card-carousel";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { EXPERIENCE_CLASSES, GROUP_CLASS_NAMES } from "@/lib/classes";
import { MEDIA, type PhotoMedia } from "@/lib/media";
import { INSTAGRAM } from "@/lib/site";

/**
 * Classes & Experiences, rebuilt from the owner's "Bodies and Pilates_Website
 * Copy_12/2026" (Modules 1 to 6), copy word for word. The URL stays /classes.
 * Every photo is the studio's own and none repeats on this page.
 */
export const metadata = pageMetadata({
  title: "Reformer, Stability Chair & Mat Pilates Classes | Bodies and Pilates NoHo",
  description:
    `Reformer Pilates classes in North Hollywood: ${GROUP_CLASS_NAMES.join(", ")}, privates and duets. 50 minutes, 7 people max.`,
  path: "/classes",
});

const breadcrumb = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Classes & Experiences", path: "/classes" },
]);

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const h2 = "font-serif text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem]";
const body = "font-sans text-[17px] leading-[1.65] sm:text-lg";

/** Card photos, keyed by EXPERIENCE_CLASSES id. Mat Work has no mat photo yet (see the report). */
const CARD_PHOTO: Record<string, PhotoMedia | null> = {
  "pilates-classics": MEDIA.classPlankWide,
  "fusion-sculpt": MEDIA.studioLogoWallChair,
  "bp-signature-flow": MEDIA.classKneelingLegPress,
  "athletic-sculpt": MEDIA.classPlankRow,
  "stretch-and-restore": MEDIA.mermaidStretch,
  "mat-work": MEDIA.supineBridge,
};

/** "Lead-in: rest" bullets, the lead-in in bold as the copy sets it. */
function LeadList({ items, className }: { items: [string, string][]; className?: string }) {
  return (
    <ul className={`space-y-4 ${className ?? ""}`}>
      {items.map(([lead, rest]) => (
        <li key={lead} className="flex gap-4">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
          <span>
            <strong className="font-semibold">{lead}:</strong> {rest}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ClassesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />

      {/* Module 1. Hero: full-width studio photo with the text on it. */}
      <PageHero
        title="Group Classes, Privates, & Events"
        subtitle="Classes for every stage that keep challenging you as you grow."
        banner={MEDIA.studioBrightRows}
        focus="object-[50%_60%]"
        tone="dark"
      />

      {/* Module 2. Group class overview: full-width text. */}
      <section aria-labelledby="group-classes-heading" className="bg-theme-cream text-theme-dark">
        <div className={`${wrap} py-24 sm:py-32`}>
          <h2 id="group-classes-heading" className={h2}>
            Group Classes
          </h2>
          <LeadList
            className={`${body} mt-10 max-w-[52rem]`}
            items={[
              ["Convenient and intimate", "50-minute classes fit your schedule. A 7-person limit keeps things personal."],
              [
                "Full-body, high-intensity, low-impact",
                "Challenging yet achievable workouts isolate and fatigue muscles while being kind to your joints.",
              ],
              [
                "Intentional flows",
                "Thoughtfully designed by your instructor with attentive, hands-on cues to get the most from every rep.",
              ],
            ]}
          />
        </div>
      </section>

      {/* Module 3. Class descriptions: carousel cards with images. Class names
          link to their detail pages; Mat Work has none yet. */}
      <section aria-label="Class descriptions" className="overflow-hidden bg-theme-white text-theme-dark">
        <div className={`${wrap} py-24 sm:py-32`}>
          <CardCarousel label="classes" cardClassName="w-[85%] sm:w-[48%] lg:w-[calc((100%-2rem)/3)]">
            {EXPERIENCE_CLASSES.map((c) => (
              <article key={c.id} id={c.id} aria-labelledby={`${c.id}-heading`} className="scroll-mt-32">
                <MediaPhoto media={CARD_PHOTO[c.id] ?? null} aspectClassName="aspect-[4/5]" sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 400px" />
                <h3 id={`${c.id}-heading`} className="mt-6 font-serif text-[1.75rem] font-semibold leading-tight tracking-[-0.01em]">
                  {c.slug ? (
                    <Link href={`/classes/${c.slug}`} className="underline-offset-4 hover:underline">
                      {c.name}
                    </Link>
                  ) : (
                    c.name
                  )}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed">
                  <strong className="font-semibold">Focus:</strong> {c.focus}
                  <br />
                  <strong className="font-semibold">Level:</strong> {c.level}
                </p>
                <p className="mt-4 font-sans text-base leading-[1.65]">{c.description}</p>
              </article>
            ))}
          </CardCarousel>
          <div className="mt-12">
            <CtaLink href="/pricing" variant="fill-dark">
              Book with Intro Offer
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Module 4. Private and duets: image left, text right. */}
      <section id="private-duets" aria-labelledby="private-heading" className="scroll-mt-24 bg-theme-tan text-theme-ink">
        <BleedSplit side="left" media={MEDIA.duetOnChair} imgClassName="object-[50%_45%]">
          <h2 id="private-heading" className={`${h2} text-theme-dark`}>
            Private Pilates &amp; Duets
          </h2>
          <p className={`${body} mt-6`}>
            Book a 55-minute 1:1 private Pilates session or bring a friend for a duet. Instructors evaluate your posture,
            movement patterns, and asymmetries, and tailor a session to build strength and balance where you need it most.
          </p>
          <p className={`${body} mt-6 font-medium`}>Great for:</p>
          <Bullets
            className={`${body} mt-3`}
            items={[
              "New practitioners who want to gain confidence.",
              "Clients navigating injuries, imbalances, pregnancy, postpartum recovery, or physical limitations.",
              "Runners, dancers, golfers, and athletes seeking tailored training support.",
              "Those who have specific performance goals or want to deepen their practice and knowledge.",
              "Friends or partners who want to share the benefit of individualized training.",
            ]}
          />
          <div className="mt-9">
            <CtaLink href="/pricing" variant="fill-dark">
              Book a Private
            </CtaLink>
          </div>
        </BleedSplit>
      </section>

      {/* Module 5. Studio rentals: text left, image right. */}
      <section id="studio-rentals" aria-labelledby="rentals-heading" className="scroll-mt-24 bg-theme-cream text-theme-dark">
        <BleedSplit side="right" media={MEDIA.studioEmptyRoom} imgClassName="object-[50%_60%]">
          <h2 id="rentals-heading" className={h2}>
            Studio Rentals &amp; Events
          </h2>
          <p className={`${body} mt-6`}>
            Looking for a private workout experience for your crew? Make the studio your own in a customized session led
            by an instructor. You choose the equipment, exercises, intensity, and playlist.
          </p>
          <p className={`${body} mt-6 font-medium`}>Great for:</p>
          <Bullets
            className={`${body} mt-3`}
            items={[
              "Bachelorette weekends and birthday celebrations",
              "Team offsites and workplace wellness events",
              "Friends’ nights out and private group gatherings",
            ]}
          />
          <div className="mt-9">
            <CtaLink href="/contact" variant="fill-dark">
              Get in Touch
            </CtaLink>
          </div>
        </BleedSplit>
      </section>

      {/* Module 6. Community events: image left, text right. */}
      <section id="community-events" aria-labelledby="community-events-heading" className="scroll-mt-24 bg-theme-dark text-theme-cream">
        <BleedSplit side="left" media={MEDIA.sunglassesPose} imgClassName="object-[50%_40%]">
          <h2 id="community-events-heading" className={h2}>
            Community Events
          </h2>
          <p className={`${body} mt-6`}>
            Movement may be our anchor, but connection is just as important. That&rsquo;s why we create moments that double
            down on good energy and belonging.
          </p>
          <LeadList
            className={`${body} mt-6`}
            items={[
              ["Themed & specialty classes", "Fun, elevated sessions that switch up the focus, playlist, or vibe."],
              ["Community challenges", "Friendly competitions to keep consistency and progress in view."],
              ["Local collabs", "Curated experiences featuring our favorite neighborhood partners to share the love."],
            ]}
          />
          <div className="mt-9">
            <CtaLink href={INSTAGRAM.url} variant="fill-cream" newTab>
              Follow Along on IG
            </CtaLink>
          </div>
        </BleedSplit>
      </section>
    </>
  );
}
