# Query fan-out and topical cluster audit (2026-12-13)

Branch: `fanout-cluster-2026-12-13`. Not merged. No prices, class names, policy wording, or the About page were changed. No schema was added.

## Sub-questions audited

| # | Sub-question |
|---|---|
| Q1 | Cost of reformer Pilates in North Hollywood |
| Q2 | What happens in a first class |
| Q3 | How this differs from Club Pilates |
| Q4 | Class size |
| Q5 | What to wear and bring |
| Q6 | Where to park |
| Q7 | Beginner friendly |
| Q8 | How often to go |
| Q9 | Reformer vs mat |
| Q10 | Private vs group |

Key: **Y** answered on the page, **P** partial (touched but no direct answer), **L** only a link out (blog or FAQ), **-** not answered.

## Audit before this pass

| Page | Q1 cost | Q2 first class | Q3 Club Pilates | Q4 size | Q5 wear/bring | Q6 parking | Q7 beginner | Q8 how often | Q9 reformer vs mat | Q10 private vs group |
|---|---|---|---|---|---|---|---|---|---|---|
| Home `/` | Y ($25 first class, private and duet prices) | - | - | Y (7 max) | - | - | P ("New here? Start with a $25 first class") | - | P (says reformer, no comparison) | P (group and private columns, 50 vs 55 min) |
| Pricing `/pricing` | Y (full menu and table) | - | - | Y (in H1) | - | - | P (first class for new clients) | - | - | P (separate cards, no comparison) |
| Schedule `/schedule` | - | P (arrive 10 min early, setup) | - | - | Y (grip socks, form-fitting clothes) | - | P ("New here?" strip) | - | - | - |
| `/classes` | P (first class CTA, private price) | P (per-class expect lists) | - | Y | - | - | Y (start with Beginner) | - | P (reformer explainer, L to mat post) | P (private block) |
| `/classes/beginner` | P ($25 first class, intro week, memberships; no drop-in) | Y (expect list) | - | Y (hero line) | L (blog link only) | - | Y | - | P (says reformer) | - |
| `/classes/fullbody` | P (same as Beginner) | P | - | Y | - | - | Y (start with Beginner) | L (blog link) | P (title history: was "Mat Pilates"; no direct answer) | - |
| `/classes/flexibility` | P (same as Beginner) | P | - | Y | - | - | Y (all levels) | - | P | - |
| `/classes/private` | Y ($100, $70 duet) | Y (expect list) | - | P (groups capped at 7) | - | - | Y (who it is for) | - | P | P ("Prefer a group?" line, L to blog) |
| FAQ `/faq` | Y | Y `#first-class` | Y `#club-pilates` | Y `#class-size` | Y `#wear`, `#signed-up` | Y `#parking` | Y `#experience` | Y `#how-often` | Y `#mat` | Y `#private` |
| Blog index `/blog` | L (cost post) | L | - | L | L | - | L | L | L | L |

Notes:
- The FAQ answers all ten. The blog has a post for every question except Club Pilates and parking.
- Contact (`/contact`) also has the parking sentence verbatim (outside the audit list, noted for completeness).
- Nothing on the site compares the studio with Club Pilates except the one FAQ answer.

## Gaps on existing service/class pages, and what this pass added

All new copy lives in `components/sections/class-answers.tsx` and renders as a "Quick Answers" band on each class detail page, between the review/pricing band and "Explore the other classes". It uses the FaqTeaser layout (serif questions, sans answers, ruled list) and the standard `SectionHeading`. Every answer leads with the answer in its first sentence and runs 2 to 4 sentences. Prices are read from `lib/pricing.ts` via `priceOf`, never retyped.

| Page | Sections added | Gap closed |
|---|---|---|
| `/classes/beginner` | How much is a Beginner class? / What should I wear and bring? / Where do I park? / Should I take a group class or a private session? | Q1 (drop-in price), Q5, Q6, Q10 |
| `/classes/fullbody` | Is Full Body a mat Pilates class? / How much is a Full Body class? / What should I wear and bring? / Where do I park? | Q9, Q1, Q5, Q6 |
| `/classes/flexibility` | How much is a Flexibility class? / What should I wear and bring? / Where do I park? / Should I take a group class or a private session? | Q1, Q5, Q6, Q10 |
| `/classes/private` | Should I book a private session or a group class? / What should I wear and bring? / Where do I park? | Q10 (direct comparison), Q5, Q6 |

Facts used: $25 first class, $36 drop-in, memberships pause anytime and cancel with 7 days' notice with no fees, grip socks mandatory and sold at the studio, 7 people max, group 50 min, privates and duets 55 min, Merrithew V2 Max reformers, address, and the parking sentence verbatim. Duets "with a friend or partner" and "props" were already on their pages.

Gaps deliberately left open (would need invented facts):
- **Q3 Club Pilates** on class pages: any comparison needs claims about Club Pilates or about the studio beyond the locked facts. Left to the FAQ. Owner question 2 below.
- **Q8 How often** on class pages: no locked fact covers frequency. The FAQ's answer is not a locked fact (see owner question 1). Full Body keeps its existing blog link.
- **Q2 first class** on Full Body and Flexibility: the expect lists already describe the class; adding first-visit logistics (arrive early, waiver) would pull in non-locked FAQ wording.
- Home, pricing, schedule, FAQ and blog index were audited only. The brief limited new sections to service and class pages.

## Internal links added (max 3 per page)

Pillar choice: the **homepage** (`/`). Its H1 is "Reformer Pilates in North Hollywood" and the code notes it as the page ranking for "pilates north hollywood" (Search Console, Oct 2026). Class pages already linked up to `/classes` via the breadcrumb and "All reformer Pilates classes", and the footer and header link home, but no in-copy link to the pillar existed.

| Page | Up (pillar) | Across (sibling) | FAQ anchor |
|---|---|---|---|
| `/classes/beginner` | `/` "reformer Pilates in North Hollywood" | `/classes/private` "a private reformer Pilates session" | `/faq#wear` "what to wear to reformer Pilates" |
| `/classes/fullbody` | `/` "reformer Pilates in North Hollywood" | `/classes/beginner` "a Beginner reformer class" | `/faq#mat` "how reformer and mat Pilates differ" |
| `/classes/flexibility` | `/` "reformer Pilates in North Hollywood" | `/classes/private` "a private reformer Pilates session" | `/faq#wear` "what to wear to reformer Pilates" |
| `/classes/private` | `/` "reformer Pilates in North Hollywood" | `/classes/beginner` "the Beginner group class" | `/faq#private` "our FAQ on private sessions" |

FAQ anchors resolve: each FAQ item renders as `<details id="...">`, and `FaqHashOpener` opens it on load.

## Contradictions and owner questions (flagged, not changed)

No new section contradicts an FAQ answer. The new cost, cancellation-adjacent and grip sock lines match `POLICY` and the FAQ. Items found in existing copy:

1. **FAQ `#how-often`** says "our most popular plan is 8 classes a month for $170". The price matches the menu, but "most popular" is an unverified claim and "twice a week" is not a locked fact. Owner: confirm both, or reword.
2. **FAQ `#club-pilates`** says "independent, woman-owned boutique studio with experienced instructors and no franchise script". "Woman-owned" and "experienced instructors" are not on the locked fact list. Owner: confirm. If confirmed, a one-line Club Pilates answer could go on the class pages in a later pass.
3. **FAQ entry with id `pregnant`** is published on `/faq` and in its FAQPage schema. This conflicts with this brief's rule never to mention that topic. It is the owners' own published policy (per the comment in `lib/faqs.ts`), so it was not touched. Owner: decide whether it stays.
4. **Existing schema with prices.** The class detail pages emit `Service` schema with `offers.price` ("36" for group, "100" for private), and `/pricing` emits an `Offer` at "25". This pass added no schema, but the brief's rule suggests these may not be wanted. Owner/George: keep or remove?
5. **FAQ `#signed-up`** uses "ample time to get settled". It is not about parking, so it does not break the "never call parking ample" rule, but it sits close. Noting only.
6. **Home tagline** "Results you can feel" is existing owner copy. Flagging only against the "no invented results" rule.
7. **Abs and Assets** still has no description, level, or detail page (`TODO(owner)` in `lib/classes.ts`). It cannot get a quick-answer section until the owner sends copy.
8. **Equipment wording.** The FAQ `#equipment` says "Merrithew reformers and stability chairs". The locked fact names the model (V2 Max), which now appears on the Full Body page only. Not a contradiction. Owner may want the model named consistently.
