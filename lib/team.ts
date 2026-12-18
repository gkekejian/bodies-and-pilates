import { MEDIA, type PhotoMedia } from "@/lib/media";

/**
 * Team on /about: the owner's official "Meet the Team" set (Canva design,
 * December 14, 2026). Exactly seven instructors, Naira first as Founder and
 * Owner. Substitute instructors are not part of the roster and are not shown.
 *
 * Bios are the four facts each instructor gave in that design: hometown,
 * certification, favorite exercise, fun fact. Text is verbatim from the
 * owner's Website Copy (December 2026), Meet the Team page; the one spaced
 * hyphen used as a dash (Naira's Mermaid line) is a comma, per house style. Never add a
 * specialty, a years count, a teaching style, or any other bio content that
 * the instructors did not supply.
 *
 * TODO(owner): who teaches which class is not known yet, so `teaches` is empty
 * for everyone and the "Teaches" line does not render. Fill it in from
 * Mindbody once confirmed.
 */
export const SHOW_TEAM = true;

/** The four bio facts render on every card (real bios arrived 2026-12-14). */
export const SHOW_BIOS = true;

/** A group class name, from lib/classes.ts (so a rename there reaches this list). */
export type ClassType = string;

export interface InstructorBio {
  hometown: string;
  certification: string;
  /** The instructor's own words, shown in quotation marks. */
  favoriteExercise: string;
  /** The instructor's own words, shown in quotation marks. */
  funFact: string;
}

export interface Instructor {
  name: string;
  firstName: string;
  /** Only Naira carries a role title. */
  role: string | null;
  /** Empty until the owner confirms assignments; an empty list renders nothing. */
  teaches: ClassType[];
  photo: PhotoMedia | null;
  bio: InstructorBio;
}

export const TEAM: Instructor[] = [
  {
    name: "Naira Sarkian",
    firstName: "Naira",
    role: "Founder and Owner",
    teaches: [],
    // Canva portrait on the card for a consistent set; the founder block keeps
    // her own photos, with the older card shot as a fallback.
    photo: MEDIA.nairaPortrait ?? MEDIA.nairaThird ?? MEDIA.nairaMain,
    bio: {
      hometown: "Glendale, CA",
      certification: "STOTT Pilates",
      favoriteExercise: "Teaser! Requires so much strength and control. And Mermaid, such a good stretch.",
      funFact:
        "I'm the owner! I opened Bodies and Pilates after falling in love with how much stronger Pilates made me feel. I wanted to build the kind of studio I couldn't find, with small classes and real, hands-on instruction.",
    },
  },
  {
    name: "Marlyn Ortiz",
    firstName: "Marlyn",
    role: null,
    teaches: [],
    photo: MEDIA.marlynPortrait,
    bio: {
      hometown: "Bronx, NY",
      certification: "Natural Pilates",
      favoriteExercise: "Short Spine, love the combination of stretch, control, and spinal mobility.",
      funFact:
        "Performed in over 8 world tours, including for Madonna and Britney Spears. Currently the director and choreographer for Bon Bon Burlesque in NY.",
    },
  },
  {
    name: "Hannah Pink",
    firstName: "Hannah",
    role: null,
    teaches: [],
    photo: MEDIA.hannahPortrait,
    bio: {
      hometown: "Orange, CA",
      certification: "Long Beach Dance Conditioning",
      favoriteExercise: "Long Spine or Swimming",
      funFact:
        "I'm also a professional dancer! I love spending time in nature (phone free) & cozying up with a book for hours.",
    },
  },
  {
    name: "Enrika Navikaite",
    firstName: "Enrika",
    role: null,
    teaches: [],
    photo: MEDIA.enrikaPortrait,
    bio: {
      hometown: "Lithuania",
      certification: "Karen Lord Pilates",
      favoriteExercise: "Everything glutes! Side lying, kick back series, lunges!!",
      funFact:
        "In my free time you can find me playing tennis, hiking, or taking a morning walk with a coffee and a croissant.",
    },
  },
  {
    name: "Altara Michelle",
    firstName: "Altara",
    role: null,
    teaches: [],
    photo: MEDIA.altaraPortrait,
    bio: {
      hometown: "Putnam Valley, NY",
      certification: "Natural Pilates",
      favoriteExercise: "Side Lying Series",
      funFact: "Loves acting, traveling, hiking, and spending time with family and friends.",
    },
  },
  {
    name: "McKinsey Shea",
    firstName: "McKinsey",
    role: null,
    teaches: [],
    photo: MEDIA.mckinseyPortrait,
    bio: {
      hometown: "Baton Rouge, LA",
      certification: "Club Pilates",
      favoriteExercise: "Swan Dive",
      funFact: "I'm also a professional dancer, dabbling in film, and am ambidextrous!",
    },
  },
  {
    name: "Bella Massey",
    firstName: "Bella",
    role: null,
    teaches: [],
    photo: MEDIA.bellaPortrait,
    bio: {
      hometown: "Napier, New Zealand",
      certification: "Barre Body Training in Australia",
      favoriteExercise: "Teaser",
      funFact: "I'm self taught in piano! I started learning on my iPad when I was 12.",
    },
  },
];

/** Card order and labels. `quoted` facts are the instructor's own words. */
export const BIO_LABELS: { key: keyof InstructorBio; label: string; quoted: boolean }[] = [
  { key: "hometown", label: "Hometown", quoted: false },
  { key: "certification", label: "Certification", quoted: false },
  { key: "favoriteExercise", label: "Favorite exercise", quoted: true },
  { key: "funFact", label: "Fun fact", quoted: true },
];

/** Label/value pairs for the facts that hold text, quoted facts in curly quotes. */
export const bioEntries = (bio: InstructorBio) =>
  BIO_LABELS.flatMap(({ key, label, quoted }) => {
    const value = bio[key]?.trim();
    if (!value) return [];
    return [{ label, value: quoted ? `“${value}”` : value }];
  });
