
/**
 * FAQ content. Rendered on /faq and used to generate FAQPage JSON-LD.
 * Entries with `answer: null` are not rendered and are left out
 * of the schema until the owner supplies the text.
 */

export const FAQ_CATEGORIES = [
  "First-Time & Getting Started",
  "Classes & Equipment",
  "Policies & Studio Logistics",
  "Memberships, Packs & Pricing",
  "General Pilates",
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export interface Faq {
  id: string;
  category: FaqCategory;
  question: string;
  /**
   * Plain text. `**text**` marks bold, `*text*` italic, `[text](/path)` a link,
   * and a blank line starts a new paragraph.
   */
  answer: string | null;
  /** What the owner must provide when `answer` is null. */
  pending?: string;
}

/**
 * The owner's FAQ copy, word for word, in her categories and order
 * ("Bodies and Pilates_Website Copy_12/2026", FAQs). It replaces the old
 * site's wording and the rebuild's earlier answers. The old "I just signed
 * up, what do I need for my first class?" entry is folded into "What happens
 * in my first class?" in that document and is no longer listed.
 */
export const FAQS: Faq[] = [
  // First-Time & Getting Started
  {
    id: "first-class",
    category: "First-Time & Getting Started",
    question: "What happens in my first class?",
    answer:
      "Arrive 10 minutes early to get settled, sign a waiver, meet your instructor, and get set up on your reformer. Every class is 50 minutes of work with a certified instructor guiding you through every move and checking your form. Grip socks are required and available for purchase at the front desk.",
  },
  {
    id: "experience",
    category: "First-Time & Getting Started",
    question: "Do I need experience to take a class?",
    answer:
      "Not at all. *Pilates Classics* is open to all levels and great for first-timers or anyone brushing up on the fundamentals. A lot of new community members start with our intro offer ($25 for your first class, or $105 for 1 week of unlimited classes) to get a feel for the studio.",
  },
  {
    id: "wear",
    category: "First-Time & Getting Started",
    question: "What should I wear?",
    answer:
      "Wear comfortable, form-fitting workout clothes that let you move easily and help your instructor see your alignment. Grip socks are required for every class.",
  },
  {
    id: "pregnant",
    category: "First-Time & Getting Started",
    question: "Can I take a class while pregnant?",
    answer:
      "Pilates can be a great fit during pregnancy, just check with your doctor first. We recommend starting with our Pilates Classics class. From the third trimester on, we ask that you stick to private sessions based on instructor discretion.",
  },
  {
    id: "age",
    category: "First-Time & Getting Started",
    question: "Is there an age limit for classes?",
    answer:
      "Clients ages 16 and 17 need instructor approval before joining, and a parent or guardian must sign the liability waiver on their behalf.",
  },

  // Classes & Equipment
  {
    id: "class-size",
    category: "Classes & Equipment",
    question: "How many people are in a class?",
    answer:
      "We cap every class at 7 people so your instructor can give everyone the attention required for a safe and effective workout.",
  },
  {
    id: "equipment",
    category: "Classes & Equipment",
    question: "What equipment do you use?",
    answer:
      "We train with Merrithew reformers and stability chairs, mats, light weights, stability balls, and Pilates rings.",
  },
  {
    id: "classes",
    category: "Classes & Equipment",
    question: "What classes do you offer?",
    answer:
      "All of our classes run for 50 minutes with a 7-person max, covering a range of training focuses: Pilates fundamentals, full-body signature flows, stretching, mat work, and more challenging athletic/strengthening sculpt classes.\n\nCheck out the [Classes & Experiences page](/classes) for full details on each format.",
  },
  {
    id: "mat",
    category: "Classes & Equipment",
    question: "Do you offer mat Pilates?",
    answer:
      "Yes! Our mat classes focus on building strength, stability, and control using your own bodyweight and a variety of props.",
  },
  {
    id: "private",
    category: "Classes & Equipment",
    question: "Do you offer private sessions?",
    answer:
      "Yes! Privates are perfect for anyone who is brand new, restricted/injured, or seeking super-tailored support. If you\u2019re working around an injury, get your doctor\u2019s OK before your session. 55-minute 1:1 privates are $100, and duets are $70 per person.",
  },

  // Policies & Studio Logistics
  {
    id: "cancellation",
    category: "Policies & Studio Logistics",
    question: "What is your cancellation policy?",
    answer:
      "Please cancel at least 12 hours before class starts. Canceling within 12 hours counts as a late cancellation and forfeits the class credit with no additional charge. Missing a class without canceling carries a $15 no-show fee.",
  },
  {
    id: "late",
    category: "Policies & Studio Logistics",
    question: "If I am running late, will I still be able to join the class?",
    answer:
      "We ask that you do your best to arrive on time so everyone gets a proper warm-up without disruptions. If you\u2019re within 5 minutes of start time, you can jump in. After 5 minutes, it\u2019s treated as a late cancellation and your credit is forfeited.",
  },
  {
    id: "nearby",
    category: "Policies & Studio Logistics",
    question: "Is the studio near Toluca Lake, Studio City, or Burbank?",
    answer:
      "Yes. Bodies and Pilates is located on Vineland Ave in North Hollywood, right near Toluca Lake, Valley Village, Studio City, and Burbank.",
  },
  {
    id: "parking",
    category: "Policies & Studio Logistics",
    question: "Where can I park?",
    answer:
      "A few first-come retail spots are available in the Muse Apartments garage, and most clients use metered street parking on Weddington St and Vineland Ave.",
  },

  // Memberships, Packs & Pricing
  {
    id: "pack-vs-membership",
    category: "Memberships, Packs & Pricing",
    question: "What is the difference between a class pack and an auto-renew membership?",
    answer:
      "Class packs give you a set number of classes to use within three months of purchase. Memberships automatically renew each billing cycle with new credits and come with discounted class rates.",
  },
  {
    id: "rollover",
    category: "Memberships, Packs & Pricing",
    question: "Do auto-renew classes roll over?",
    answer: "Membership credits apply to that billing cycle and don\u2019t roll over into the next one.",
  },
  {
    id: "pack-expiry",
    category: "Memberships, Packs & Pricing",
    question: "Do class packs expire?",
    answer: "Yes, class packs expire three months after purchase.",
  },
  {
    id: "how-often",
    category: "Memberships, Packs & Pricing",
    question: "How often should I do Pilates?",
    answer:
      "Target 1-2 sessions per week to build consistency, or 3-4 per week to see real change. Our most popular option is 8 classes/month for $170.",
  },
  {
    id: "pause-cancel",
    category: "Memberships, Packs & Pricing",
    question: "Can I pause or cancel my membership?",
    answer:
      "Yes. You can pause anytime or cancel with 7 days\u2019 notice. Our recurring memberships don\u2019t require any commitment.",
  },
  {
    id: "refunds",
    category: "Memberships, Packs & Pricing",
    question: "Do you offer refunds or transfers?",
    answer: "All sales are final, and classes are non-refundable and non-transferable.",
  },
  {
    id: "classpass",
    category: "Memberships, Packs & Pricing",
    question: "Do you take ClassPass?",
    answer:
      "Yes, we\u2019re on ClassPass. If you end up loving it, booking direct is a better value. Start with our intro offer ($105 for 1 week of unlimited classes) followed by memberships starting at $130/month with flexible pausing and 7-day cancellation.",
  },

  // General Pilates
  {
    id: "what-is-reformer",
    category: "General Pilates",
    question: "What is reformer Pilates?",
    answer:
      "Reformer Pilates is low-impact strength, flexibility, and mobility training on a spring-loaded reformer. The springs add resistance to classic Pilates movements, building strength, control, and alignment without straining joints.",
  },
  {
    id: "lagree",
    category: "General Pilates",
    question: "What is the difference between Lagree and reformer Pilates?",
    answer:
      "Lagree is a separate method taught on its own machine. Reformer Pilates offers controlled strength, mobility, and flexibility work on the reformer, with more emphasis on form, precision, and posture. Lagree and Bodies and Pilates workouts are both low-impact and high-intensity. Pilates is ideal if you want flexibility, balance, and alignment alongside strength.",
  },
  {
    id: "club-pilates",
    category: "General Pilates",
    question: "How is Bodies and Pilates different from Club Pilates?",
    answer:
      "Bodies and Pilates is an independent, woman-owned boutique Pilates studio in North Hollywood with experienced instructors, 7-person caps, and no franchise playbook.",
  },
  {
    id: "back-pain",
    category: "General Pilates",
    question: "Is Pilates good for back pain?",
    answer:
      "A lot of clients come in to build the deep core and postural strength that supports their back. Always tell your instructor about any injuries before class, and check with your doctor if you have any medical conditions.",
  },
  {
    id: "men",
    category: "General Pilates",
    question: "Do men do Pilates?",
    answer:
      "Definitely. Anyone can benefit from strength, mobility, and control, and everyone\u2019s welcome on the equipment.",
  },
];

export const faqById = (id: string) => {
  const faq = FAQS.find((f) => f.id === id);
  if (!faq) throw new Error(`Unknown FAQ id: ${id}`);
  return faq;
};

/** The three questions used by the FAQ teasers on Home and /intro-offer. */
export const TEASER_FAQ_IDS = ["experience", "first-class", "parking"] as const;

/** An answer without its markup, for schema and other plain-text uses. */
export const plainAnswer = (answer: string) =>
  answer
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
    .replace(/\n\n/g, " ");

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.filter((f) => f.answer).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainAnswer(f.answer!) },
    })),
  };
}
