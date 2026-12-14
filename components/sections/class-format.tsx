import { CtaLink } from "@/components/ui/cta-link";
import { ClassMedia, hasClassMedia } from "@/components/sections/class-media";
import { eyebrowClass } from "@/components/sections/section-heading";
import { PRIVATE, offerHref } from "@/lib/pricing";
import { FIRST_CLASS_CTA, introBookingHref } from "@/lib/site";
import type { ClassFormat } from "@/lib/classes";
import { cn } from "@/lib/utils";

const privateSession = PRIVATE[0];

export function classCta(c: ClassFormat) {
  return c.slug === "private"
    ? { label: privateSession.cta, href: offerHref(privateSession) }
    : { label: FIRST_CLASS_CTA, href: introBookingHref() };
}

/**
 * One class format: who it is for, level, what to expect, and its studio photos or clips.
 * Used on /classes (headingLevel h2) and on each detail page.
 */
export function ClassFormatBlock({
  format,
  headingLevel = "h2",
  showHeading = true,
  detailLink = true,
  reverse,
}: {
  format: ClassFormat;
  headingLevel?: "h2" | "h3";
  showHeading?: boolean;
  detailLink?: boolean;
  reverse?: boolean;
}) {
  const Heading = headingLevel;
  const cta = classCta(format);
  // Group classes show the owner's Focus words; Private keeps its "what to expect" list.
  const listHeading = format.focus ? "Focus" : `What to expect in ${format.duration}`;
  const listItems = format.focus ?? format.expect;
  const withMedia = hasClassMedia(format.slug);

  return (
    <article id={format.slug} className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-16">
      <div className={cn(withMedia ? "lg:col-span-7" : "lg:col-span-12 lg:max-w-4xl", reverse && withMedia && "lg:order-2")}>
        <p className={`${eyebrowClass} mb-4`}>
          {format.level} &middot; {format.duration}
        </p>
        {showHeading && (
          <Heading className="font-serif text-4xl font-light leading-tight text-brown-900 sm:text-5xl">{format.name}</Heading>
        )}
        <p className="mt-5 font-sans text-base leading-[1.75] text-charcoal-800/85 sm:text-lg">{format.blurb}</p>

        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            {format.forWho && (
              <>
                <dt className="mb-3 smallcaps text-[15px] text-brown-700">Who it is for</dt>
                <dd className="mb-6 font-sans text-sm leading-relaxed text-charcoal-800/85">{format.forWho}</dd>
              </>
            )}
            <dt className="smallcaps text-[15px] text-brown-700">
              Difficulty
            </dt>
            <dd className="mt-3 font-sans text-sm leading-relaxed text-charcoal-800/85">{format.level}</dd>
          </div>
          {listItems && (
            <div>
              <dt className="smallcaps text-[15px] text-brown-700">
                {listHeading}
              </dt>
              <dd className="mt-3">
                <ul className="space-y-2.5 font-sans text-sm leading-relaxed text-charcoal-800/85">
                  {listItems.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brown-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <CtaLink href={cta.href}>{cta.label}</CtaLink>
          {format.slug !== "private" && (
            <CtaLink href="/schedule" variant="text">
              See {format.name} class times
            </CtaLink>
          )}
          {detailLink && (
            <CtaLink href={`/classes/${format.slug}`} variant="text">
              More about {format.name}
            </CtaLink>
          )}
        </div>
      </div>
      {withMedia && (
        <ClassMedia mediaKey={format.slug} className={cn("lg:col-span-5", reverse && "lg:order-1")} />
      )}
    </article>
  );
}
