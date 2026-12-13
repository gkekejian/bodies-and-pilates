import Link from "next/link";
import { SectionHeading } from "@/components/sections/section-heading";
import type { ClassSlug } from "@/lib/classes";
import { priceOf } from "@/lib/pricing";
import { ADDRESS } from "@/lib/site";

const link = "font-medium text-brown-700 underline underline-offset-4 hover:text-brown-900";

/**
 * Query fan-out pass (2026-12-13, FANOUT-AUDIT.md): short, answer-first
 * replies to the questions each class page did not yet answer. Locked facts
 * and facts already on the page only. Each page adds at most three links:
 * up to the pillar (home, "Reformer Pilates in North Hollywood"), across to
 * one sibling class, and to the matching FAQ anchor.
 */

/** Owners' canonical parking sentence, verbatim (2026-11-13). Never paraphrase. */
const PARKING =
  "A few retail parking spots are available in the Museum Apartments garage, first come. Most clients park on the street: metered street parking is available on Weddington St and Vineland Ave.";

const cost = (name: string) => ({
  q: `How much is a ${name} class?`,
  a: (
    <>
      Your first class is {priceOf("first-class")}, and a single drop-in class is {priceOf("single")} after that.
      Memberships pause anytime and cancel with 7 days&apos; notice, with no fees.
    </>
  ),
});

const parking = {
  q: "Where do I park?",
  a: (
    <>
      {PARKING} The studio is at {ADDRESS.street}, North Hollywood, CA 91601.
    </>
  ),
};

const PILLAR = (
  <Link href="/" className={link}>
    reformer Pilates in North Hollywood
  </Link>
);

interface Answers {
  title: string;
  answers: { q: string; a: React.ReactNode }[];
}

const ANSWERS: Record<ClassSlug, Answers> = {
  beginner: {
    title: "Before your first Beginner class",
    answers: [
      cost("Beginner"),
      {
        q: "What should I wear and bring?",
        a: (
          <>
            Bring grip socks: they are mandatory in every class, and the studio sells them if you forget yours. For
            clothing, see{" "}
            <Link href="/faq#wear" className={link}>
              what to wear to reformer Pilates
            </Link>{" "}
            in our FAQ.
          </>
        ),
      },
      parking,
      {
        q: "Should I take a group class or a private session?",
        a: (
          <>
            Group classes are 50 minutes with never more than 7 people, and privates and duets are 55 minutes with your
            instructor. If you want one-on-one coaching on the basics, book{" "}
            <Link href="/classes/private" className={link}>
              a private reformer Pilates session
            </Link>
            .
          </>
        ),
      },
    ],
  },
  fullbody: {
    title: "Before you book Full Body",
    answers: [
      {
        q: "Is Full Body a mat Pilates class?",
        a: (
          <>
            No. Full Body is taught on Merrithew V2 Max reformers, with props when you want more challenge. Our FAQ
            explains{" "}
            <Link href="/faq#mat" className={link}>
              how reformer and mat Pilates differ
            </Link>
            . New to the reformer? Start with{" "}
            <Link href="/classes/beginner" className={link}>
              a Beginner reformer class
            </Link>
            .
          </>
        ),
      },
      cost("Full Body"),
      {
        q: "What should I wear and bring?",
        a: "Bring grip socks: they are mandatory in every class. If you forget yours, they are sold at the studio.",
      },
      parking,
    ],
  },
  flexibility: {
    title: "Before you book Flexibility",
    answers: [
      cost("Flexibility"),
      {
        q: "What should I wear and bring?",
        a: (
          <>
            Bring grip socks: they are mandatory in every class, and the studio sells them if you forget yours. For
            clothing, see{" "}
            <Link href="/faq#wear" className={link}>
              what to wear to reformer Pilates
            </Link>{" "}
            in our FAQ.
          </>
        ),
      },
      parking,
      {
        q: "Should I take a group class or a private session?",
        a: (
          <>
            Group classes are 50 minutes with never more than 7 people, and privates and duets are 55 minutes with your
            instructor. For a session planned entirely around you, book{" "}
            <Link href="/classes/private" className={link}>
              a private reformer Pilates session
            </Link>
            .
          </>
        ),
      },
    ],
  },
  private: {
    title: "Before your private session",
    answers: [
      {
        q: "Should I book a private session or a group class?",
        a: (
          <>
            Book a private if you want all 55 minutes with your instructor; group classes are 50 minutes with never more
            than 7 people. Duets are also 55 minutes, for you and a friend or partner. If the reformer is new to you,{" "}
            <Link href="/classes/beginner" className={link}>
              the Beginner group class
            </Link>{" "}
            is the other way to start. More in{" "}
            <Link href="/faq#private" className={link}>
              our FAQ on private sessions
            </Link>
            .
          </>
        ),
      },
      {
        q: "What should I wear and bring?",
        a: "Bring grip socks: they are mandatory for every session. If you forget yours, they are sold at the studio.",
      },
      parking,
    ],
  },
};

/** Answer-first quick answers on each class page, in the FaqTeaser layout. */
export function ClassAnswers({ slug }: { slug: ClassSlug }) {
  const { title, answers } = ANSWERS[slug];
  return (
    <section aria-labelledby="class-answers-heading" className="bg-cream-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="class-answers-heading"
            eyebrow="Quick Answers"
            title={title}
            intro={<p>Short answers from Bodies and Pilates, a boutique studio for {PILLAR}.</p>}
          />
        </div>
        <div className="divide-y divide-brown-700/25 border-y border-brown-700/25 lg:col-span-8">
          {answers.map(({ q, a }) => (
            <div key={q} className="py-6">
              <h3 className="font-serif text-2xl text-brown-900">{q}</h3>
              <p className="mt-3 font-sans text-base leading-[1.75] text-charcoal-800/85">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
