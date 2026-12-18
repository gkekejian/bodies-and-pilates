/**
 * Client testimonials, owner-supplied October 12, 2026.
 *
 * Excerpts are verbatim and attributions are exactly as provided. The
 * ClassPass reviews are public reviews on the studio's ClassPass page. Do not
 * edit a quote; replace it with another real review instead.
 *
 * Visible content only: no aggregateRating or Review schema is built from
 * these or from the ClassPass rating.
 */

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
}

const CLIENT_REVIEW: Testimonial = {
  id: "client-naira",
  quote:
    "Naira is a 10 out of 10. She is a genuine instructor. She is friendly and really cares about everyone in the class. I felt like I got my money's worth.",
  attribution: "Client review",
};

// The old site's "The Reviews" slideshow, verbatim (research-report.md,
// Testimonials 1 to 3). The old site printed no names, so they carry the same
// attribution as the owner-supplied client review.
const OLD_SITE_REVIEWS: Testimonial[] = [
  {
    id: "old-site-1",
    quote:
      "Naira is a 10 out of 10. She is a genuine instructor. She is friendly and really cares about everyone in the class. She has a lovely presence. I felt like I got my moneys worth. I was very impressed and I look forward to taking another class there.",
    attribution: "Client review",
  },
  {
    id: "old-site-2",
    quote:
      "Naira is very charming and kind but works us to a sweat, while being accommodating to our particular circumstances. I really enjoy her sessions.",
    attribution: "Client review",
  },
  {
    id: "old-site-3",
    quote: "I LOVE her classes! She has the best energy, it's calm and yet the sessions are very challenging.",
    attribution: "Client review",
  },
];

const CLASSPASS_REVIEWS: Testimonial[] = [
  {
    id: "sasha",
    quote:
      "Such a great workout! Definitely a hard class but totally worth it. The instructor was so kind and came around helping to fix form. Since it's a small studio, you get personalized attention.",
    attribution: "Sasha, via ClassPass",
  },
  {
    id: "penny",
    quote:
      "Absolutely phenomenal class. I have never felt more worked in a flexibility class, and I loved it. She brings something new every time.",
    attribution: "Penny, via ClassPass",
  },
  {
    id: "lori",
    quote: "This class is very challenging but the teacher is great. She's patient and knowledgeable and really instructive.",
    attribution: "Lori, via ClassPass",
  },
  {
    id: "jason",
    quote: "The best ever. She helps with men learning and really pushes you to your limits.",
    attribution: "Jason, via ClassPass",
  },
  {
    id: "taylor",
    quote: "Best instructor. The flow is sooo good. I love this studio!!",
    attribution: "Taylor, via ClassPass",
  },
];

/**
 * Four Google reviews from the owner's Website Copy (December 2026), Home
 * Module 7, verbatim with their attributions. Home shows them first.
 */
const GOOGLE_REVIEWS_12_2026: Testimonial[] = [
  {
    id: "google-carla",
    quote:
      "If you're looking for the best reformer Pilates in North Hollywood, this is it. I’ve been taking the Full Body classes at Bodies and Pilates and the results are incredible. Naira and the other instructors are experts at cueing and hands-on adjustments, which has helped my posture and core strength tremendously.",
    attribution: "Carla via Google Reviews",
  },
  {
    id: "google-natia",
    quote:
      "I don’t usually write reviews but I had to for this place. I’ve tried a few Pilates studios before and this one just feels different. It’s really clean, the vibe is super chill, and it’s not intimidating at all. The instructors are really sweet but also make sure you’re doing everything right, which I appreciate because I actually feel the workout way more.",
    attribution: "Natia via Google Reviews",
  },
  {
    id: "google-lianna",
    quote:
      "I absolutely love this Pilates studio! Every instructor I’ve taken has been exceptional, and the level of care, attention, and professionalism is truly unmatched.",
    attribution: "Lianna via Google Reviews",
  },
  {
    id: "google-bernadett",
    quote:
      "Bodies and Pilates is a wonderful studio! I came into the studio knowing nothing about reformer Pilates, and now I feel confident around a reformer. Naira and the entire team have created a warm and welcoming space.",
    attribution: "Bernadett via Google Reviews",
  },
];

/**
 * Home and intro offer: the old site's three reviews first, as its slideshow
 * ran them, then the ClassPass reviews. The first old review is the full text
 * of the owner-supplied excerpt, so the excerpt is not repeated here.
 */
export const HOME_TESTIMONIALS: Testimonial[] = [...OLD_SITE_REVIEWS, ...CLASSPASS_REVIEWS];

/** Home only: the four Google reviews prepended to the existing set (the intro offer page keeps HOME_TESTIMONIALS). */
export const HOME_PAGE_TESTIMONIALS: Testimonial[] = [...GOOGLE_REVIEWS_12_2026, ...HOME_TESTIMONIALS];

/** About: all six, the client review first. */
export const ABOUT_TESTIMONIALS: Testimonial[] = [CLIENT_REVIEW, ...CLASSPASS_REVIEWS];
