/**
 * The class list: the one place class names live. Renaming a class is an
 * edit to this file; the pages, the FAQ, llms.txt and the team list read the
 * names from here. (Free text outside code still names classes: the One-Week
 * Unlimited detail in lib/pricing.ts and some blog posts. Search for the old
 * name there when renaming.)
 *
 * Five group classes plus Private (and its Duet option), December 2026.
 * Names, focus, level, and descriptions are the owner's own copy, word for
 * word ("Bodies & Pilates_Website Copy_12/2026", Classes & Experiences page).
 * Group classes are 50 minutes. The old Beginner, Full Body, Flexibility, and
 * Abs and Assets URLs redirect to /classes (next.config.mjs).
 * TODO(owner): a "who it is for" line for each class except Pilates Classics.
 */
import { PRIVATE } from "@/lib/pricing";

export type ClassSlug =
  | "bp-signature-flow"
  | "athletic-sculpt"
  | "fusion-sculpt"
  | "pilates-classics"
  | "stretch-and-restore"
  | "private";

export interface ClassFormat {
  slug: ClassSlug;
  name: string;
  /** Used as the detail page title tag + H1. */
  pageTitle: string;
  /** Optional title tag when "pageTitle | Bodies and Pilates" runs past about 60 characters. */
  seoTitle?: string;
  metaDescription: string;
  level: string;
  duration: string;
  oneLiner: string;
  /** The class description, in the studio's voice. */
  blurb: string;
  /** Only where the owner has written one. */
  forWho?: string;
  description: string;
  /** The owner's "Focus" words for the class. */
  focus?: string[];
  expect?: string[];
}

/** A group class from the owner's copy: name, focus, level, and her description. */
const groupClass = (c: {
  slug: ClassSlug;
  name: string;
  pageTitle: string;
  seoTitle?: string;
  metaDescription: string;
  level: string;
  focus: string[];
  description: string;
  forWho?: string;
}): ClassFormat => ({
  ...c,
  duration: "50 minutes",
  oneLiner: `Focus: ${c.focus.join(", ")}. ${c.level}.`,
  blurb: c.description,
});

export const CLASSES: ClassFormat[] = [
  groupClass({
    slug: "bp-signature-flow",
    name: "BP Signature Flow",
    pageTitle: "BP Signature Flow Pilates Class in North Hollywood",
    seoTitle: "BP Signature Flow, North Hollywood | Bodies and Pilates",
    metaDescription:
      "BP Signature Flow: our signature high-intensity, full-body Pilates class in North Hollywood. 50 minutes, 7 people max. Your first class is $25.",
    level: "Level 4/5",
    focus: ["Strength", "Endurance", "Mobility", "Stability"],
    description:
      "Classic for a reason. Our signature high-intensity, full-body class blends core Pilates principles with fresh, intentional sequencing to elevate your overall fitness and leave you feeling strong, lengthened, and energized.",
  }),
  groupClass({
    slug: "athletic-sculpt",
    name: "Athletic Sculpt",
    pageTitle: "Athletic Sculpt Pilates Class in North Hollywood",
    seoTitle: "Athletic Sculpt Pilates, North Hollywood | Bodies and Pilates",
    metaDescription:
      "Athletic Sculpt in North Hollywood: heavier springs, quicker transitions, and more reps to strengthen, sculpt, and tone. 7 people max. First class $25.",
    level: "Level 5/5",
    focus: ["Strength", "Sculpt", "Tone"],
    description:
      "Turn up the intensity with heavier springs, quicker transitions, and more reps to target and fatigue each muscle group. Amplify progress with lots of layers and props to strengthen, sculpt, and tone the entire body.",
  }),
  groupClass({
    slug: "fusion-sculpt",
    name: "Fusion Sculpt [Reformer + Chair]",
    pageTitle: "Fusion Sculpt: Reformer and Chair Pilates in North Hollywood",
    seoTitle: "Fusion Sculpt Pilates, North Hollywood | Bodies and Pilates",
    metaDescription:
      "Fusion Sculpt in North Hollywood: a dynamic reformer and stability chair Pilates class for coordination and total-body control. First class $25.",
    level: "Level 4.5/5",
    focus: ["Balance", "Control", "Strength", "Endurance"],
    description:
      "This dynamic reformer and stability chair class challenges your coordination, awareness, and total-body control as you transition between apparatuses during a thoughtfully layered flow.",
  }),
  groupClass({
    slug: "pilates-classics",
    name: "Pilates Classics",
    pageTitle: "Pilates Classics: Pilates Fundamentals in North Hollywood",
    seoTitle: "Pilates Classics, North Hollywood | Bodies and Pilates",
    metaDescription:
      "Pilates Classics in North Hollywood: master the essentials and build a strong foundation. All levels, 7 people max. Your first class is $25.",
    level: "All levels",
    focus: ["Fundamentals"],
    forWho: "Anyone just starting out, working with limitations, or brushing up on the basics.",
    description:
      "Just starting out, working with limitations, or brushing up on the basics? Master the essentials, gain confidence on the equipment, and build a strong foundation in proper movement, technique, and alignment.",
  }),
  groupClass({
    slug: "stretch-and-restore",
    name: "Stretch & Restore",
    pageTitle: "Stretch & Restore Pilates Class in North Hollywood",
    seoTitle: "Stretch & Restore Pilates, North Hollywood | Bodies and Pilates",
    metaDescription:
      "Stretch & Restore in North Hollywood: an active stretching Pilates class for flexibility, mobility, and posture. 7 people max. First class $25.",
    level: "Level 2.5/5",
    focus: ["Flexibility", "Mobility", "Posture"],
    description:
      "This class prioritizes fluid movement and functional mobility through strength and control. Reset with an active stretching session where you hold, press, and work through positions that keep your muscles engaged. Move into full ranges of motion and leave feeling looser, taller, and re-energized.",
  }),
  {
    slug: "private",
    name: "Private",
    pageTitle: "Private Pilates Sessions in North Hollywood",
    metaDescription:
      "Private reformer Pilates sessions in North Hollywood: $100 for 55 minutes 1:1, or $70 per person for duets. Book a private session today.",
    level: "All levels",
    duration: "55 minutes",
    oneLiner: "One-on-one reformer Pilates built entirely around your body and goals.",
    blurb:
      "One-on-one with your instructor for 55 minutes. We plan every exercise and spring setting around you. Want to bring a friend or partner? Book a duet.",
    forWho:
      "Beginners who want a head start, clients working around an injury with their doctor's OK, and anyone who prefers individual attention.",
    description:
      "A 55-minute private reformer session with your instructor. Every exercise, spring setting, and cue is chosen for you. Duets are available if you want to train with a friend or partner.",
    expect: [
      "A conversation about your goals, history, and any injuries.",
      "A session planned around you, on the reformer and with props as needed.",
      "Continuous coaching on form, at your pace.",
      "Clear next steps, whether that is group classes or more private work.",
    ],
  },
];

export const GROUP_CLASSES = CLASSES.filter((c) => c.slug !== "private");

/** The five group classes by name, in schedule order. */
export const GROUP_CLASS_NAMES = GROUP_CLASSES.map((c) => c.name);

/** "A, B, C, and D" */
export const listWithAnd = (items: string[]) =>
  items.length < 3 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

const duetOffer = PRIVATE.find((o) => o.id === "duet")!;

export interface LineupEntry {
  key: string;
  name: string;
  /** The class's detail page. */
  href: string;
  /** The description the codebase already uses for it. */
  description: string;
}

/**
 * The seven ways in, as the Home carousel shows them: the five group classes,
 * then Private and its Duet option (which shares the Private page). Names and
 * descriptions come from the entries above and the Duet offer.
 */
export const CLASS_LINEUP: LineupEntry[] = [
  ...GROUP_CLASSES.map((c) => ({ key: c.slug, name: c.name, href: `/classes/${c.slug}`, description: c.oneLiner })),
  ...CLASSES.filter((c) => c.slug === "private").map((c) => ({
    key: c.slug,
    name: c.name,
    href: `/classes/${c.slug}`,
    description: c.oneLiner,
  })),
  { key: duetOffer.id, name: duetOffer.name, href: "/classes/private", description: duetOffer.detail },
];

export const classBySlug = (slug: ClassSlug) => {
  const c = CLASSES.find((k) => k.slug === slug);
  if (!c) throw new Error(`Unknown class: ${slug}`);
  return c;
};

/**
 * The six class cards on Home (Module 4) and Classes & Experiences (Module 3),
 * verbatim from the owner's "Bodies and Pilates_Website Copy_12/2026". The
 * card names follow that document, so Fusion Sculpt reads "(Reformer + Chair)"
 * here while CLASSES above keeps the Mindbody square brackets for the detail
 * page and schedule.
 *
 * Mat Work / Off the Reformer is not bookable in Mindbody yet and has no
 * detail page, so `slug` is null: its cards link to /classes#mat-work and the
 * page's general booking buttons, never to a made-up Mindbody link.
 */
export interface ExperienceClass {
  /** Anchor id on /classes. */
  id: string;
  /** The class's detail page slug, or null when it has none (Mat Work). */
  slug: ClassSlug | null;
  name: string;
  focus: string;
  level: string;
  description: string;
}

export const EXPERIENCE_CLASSES: ExperienceClass[] = [
  {
    id: "pilates-classics",
    slug: "pilates-classics",
    name: "Pilates Classics",
    focus: "Fundamentals",
    level: "All",
    description:
      "Just starting out, working with limitations, or brushing up on the basics? Master the essentials, gain confidence on the equipment, and build a strong foundation in proper movement, technique, and alignment.",
  },
  {
    id: "fusion-sculpt",
    slug: "fusion-sculpt",
    name: "Fusion Sculpt (Reformer + Chair)",
    focus: "Balance | Control | Strength | Endurance",
    level: "4.5/5",
    description:
      "This dynamic reformer and stability chair class challenges your coordination, awareness, and total-body control as you transition between apparatuses during a thoughtfully layered flow.",
  },
  {
    id: "bp-signature-flow",
    slug: "bp-signature-flow",
    name: "BP Signature Flow",
    focus: "Strength | Endurance | Mobility | Stability",
    level: "4/5",
    description:
      "Classic for a reason. Our signature high-intensity, full-body class blends core Pilates principles with fresh, intentional sequencing to elevate your overall fitness and leave you feeling strong, lengthened, and energized.",
  },
  {
    id: "athletic-sculpt",
    slug: "athletic-sculpt",
    name: "Athletic Sculpt",
    focus: "Strength | Sculpt | Tone",
    level: "5/5",
    description:
      "Turn up the intensity with heavier springs, quicker transitions, and more reps to target and fatigue each muscle group. Amplify progress with lots of layers and props to strengthen, sculpt, and tone the entire body.",
  },
  {
    id: "stretch-and-restore",
    slug: "stretch-and-restore",
    name: "Stretch & Restore",
    focus: "Flexibility | Mobility | Posture",
    level: "2.5/5",
    description:
      "This class prioritizes fluid movement and functional mobility through strength and control. Reset with an active stretching session where you hold, press, and work through positions that keep your muscles engaged. Move into full ranges of motion and leave feeling looser, taller, and re-energized.",
  },
  {
    id: "mat-work",
    slug: null,
    name: "Mat Work / Off the Reformer",
    focus: "Strength | Stability | Control",
    level: "All",
    description:
      "Keep things simple (yet seriously effective) using your body weight and props on the mat. This challenging, full-body workout emphasizes form and precision, the perfect companion to your reformer routine.",
  },
];
