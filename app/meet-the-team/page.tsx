import { CtaLink } from "@/components/ui/cta-link";
import { MediaPhoto } from "@/components/ui/media";
import { PageHero } from "@/components/sections/section-heading";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { MEDIA } from "@/lib/media";
import { TEAM, type InstructorBio } from "@/lib/team";

/**
 * Meet the Team (net-new, owner's "Bodies and Pilates_Website Copy_12/2026",
 * Modules 1 to 3). The seven instructors, their Canva portraits, and the
 * four-fact bios from lib/team.ts, with the document's labels.
 */
export const metadata = pageMetadata({
  title: "Meet Your Pilates Instructors | Bodies and Pilates North Hollywood",
  description:
    "Meet the seven Pilates instructors at Bodies and Pilates in North Hollywood: hometowns, certifications, and favorite exercises. Book a class.",
  path: "/meet-the-team",
});

const breadcrumb = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Meet the Team", path: "/meet-the-team" },
]);

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const h2 = "font-serif text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem]";
const body = "font-sans text-[17px] leading-[1.65] sm:text-lg";

/** The document's labels for the four bio facts, in its order. */
const LABELS: { key: keyof InstructorBio; label: string }[] = [
  { key: "hometown", label: "Hometown" },
  { key: "certification", label: "Certification" },
  { key: "favoriteExercise", label: "Favorite Pilates Exercise" },
  { key: "funFact", label: "Fun Facts" },
];

export default function MeetTheTeamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />

      {/* Module 1. Hero: full-width studio photo with the text on it. */}
      <PageHero title="Meet Your Instructors" banner={MEDIA.cueingWithMic} focus="object-[50%_35%]" tone="dark" />

      {/* Module 2. Overview: full-width text. */}
      <section aria-labelledby="values-heading" className="bg-theme-cream text-theme-dark">
        <div className={`${wrap} py-24 sm:py-32`}>
          <h2 id="values-heading" className={h2}>
            Committed to Core Values
          </h2>
          <p className={`${body} mt-10`}>Each instructor on our team has:</p>
          <ul className={`${body} mt-4 max-w-[48rem] space-y-3`}>
            {[
              "Deep expertise in Pilates principles and how the body moves.",
              "Experience with adjusting and guiding all levels in real time.",
              "A genuine (and contagious) love and appreciation for the practice.",
            ].map((item) => (
              <li key={item} className="flex gap-4">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Module 3. Instructor bios: equal cards, each with its portrait. */}
      <section aria-label="Instructor bios" className="bg-cream-200 py-20 sm:py-28">
        <div className={wrap}>
          <ul className="flex flex-wrap justify-center gap-8">
            {TEAM.map((person) => (
              <li key={person.name} className="w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] xl:w-[calc((100%-6rem)/4)]">
                <article
                  aria-labelledby={`${person.firstName.toLowerCase()}-heading`}
                  className="flex h-full flex-col bg-cream-50 shadow-[0_1px_3px_rgba(43,42,39,0.10),0_8px_24px_rgba(43,42,39,0.05)]"
                >
                  <MediaPhoto
                    media={person.photo}
                    aspectClassName="aspect-[378/574]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 id={`${person.firstName.toLowerCase()}-heading`} className="font-serif text-3xl text-brown-900">
                      {person.name}
                    </h3>
                    <dl className="mt-5 space-y-4">
                      {LABELS.map(({ key, label }) => (
                        <div key={key}>
                          <dt className="smallcaps text-[15px] text-brown-700">{label}:</dt>
                          <dd className="mt-1.5 font-sans text-sm leading-relaxed text-charcoal-800/85">{person.bio[key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex justify-center">
            <CtaLink href="/schedule">Book a Class</CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
