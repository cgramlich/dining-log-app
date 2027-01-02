# MenuCaptain — BRIEFING

**Deck-ready. Written to leave the machine.** Accurate as of 2026-12-31. Derived from
`HANDOFF.md`; if a figure differs, the handoff is right and this is stale.

Every person and restaurant named in this file is **fabricated** and labelled as such. No real
user data appears here.

---

## The arc

**Situation.** Eating out generates a surprising amount of memory worth keeping — what you
ordered, whether it was any good, who you were with, what it cost — and almost all of it is lost.
The photos scatter into a camera roll. The dish name is gone by the next visit. The question
"what did I have here last time?" has no answer.

**Problem.** The category is dominated by review platforms, which are built for the *next*
stranger rather than for you. They want your rating in public and give you back a crowd average.
Nobody is building the private version: a notebook that remembers your own eating.

**What was done.** MenuCaptain reads restaurant menus — scanned, photographed, or from a link —
and turns them into structured, searchable data. On top of that sits a personal log: dishes,
photos, ratings, notes, who you were with, what it cost. Around it sit the things eating out
actually needs but nobody has: split the check from a photo of the receipt, run a group order
where everyone adds their own picks from the real menu, and settle "where shall we eat?" with a
vote that needs no app and no account.

**What it means now.** It is live at **menucaptain.com**, installable, and in daily real use.
The billing infrastructure is live. A soft launch to friends starts on December 31, 2026: the website for
everyone, and on iPhone a test version through Apple's TestFlight. The app stores come after that.

**What daily use keeps finding.** Almost none of the recent work was new capability. It was
features that were built correctly and then quietly told the truth about the wrong thing: a
"most loved dish" that was really the alphabetically first one, because nothing had yet been
eaten twice; a menu importer that read the one section a restaurant's page happened to ship and
called it the whole menu; a five-star rating that drew as five empty outlines. Each was invisible
until somebody used the app on a real evening and looked at the screen. That is the argument for
building the thing you personally need: the bugs that survive testing are the ones only use can
find.

---

## Concrete figures

| Figure | Value | As of |
|---|---|---|
| Web app | v1.691.2 | 2027-01-02 |
| Backend | v0.209.1 | 2027-01-01 |
| Front end | a single HTML file, ~3.5 MB, translated once before it is sent (~0.7 MB on the wire) | 2027-01-02 |
| Backend | ~17,500 lines of Python (FastAPI) | 2026-12-31 |
| Free tier | 75 AI calls + 15 Discovery lookups, lifetime | current |
| Pro | $2.99/month or $19.99/year on the website | current, live in Stripe, set to change before the store launch |
| Cost of a fully-consumed free tier | ~$2.30 per user | modelled |
| AI model, all eight tasks | Claude Sonnet 5.5 | since 2026-10-11 (Sonnet 5 from 2026-08) |
| Versions shipped in the fortnight to 2026-09-06 | 40+, each from real use | 2026-09-06 |
| Versions shipped since 2026-09-06 | 43, every one from real use | 2026-09-28 |

**The free tier is priced as customer acquisition cost, not as a trial.** A user who exhausts it
entirely costs about $2.30. That is a deliberate, bounded number — the tier is metered by *spend*
rather than by days or by feature gates, so the cost of a free user cannot run away.

---

## Quotable claims — each survives a follow-up question

> The free tier is a marketing budget with a hard ceiling, not a countdown.

> Everything is metered by what it costs us, not by what day it is.

> The group vote works with no app and no account. That is the point: the person who has to be
> talked into installing something is exactly the person who won't vote.

> A wrong guess produces no error message. It just quietly describes the wrong person for ever.

> A receipt total is often more correct than the sum of the items — service charges, comps and
> corkage are on the bill and not in the list. So the app shows you the disagreement rather than
> silently overwriting either number.

> One HTML file. Deploying is a git push.

> The hardest bugs were not crashes. They were screens that confidently displayed the wrong
> answer, and every one of them was found by using the app rather than testing it.

> A favourite has to have been ordered twice. Anything else is just the first thing you happened
> to like, and the app should not call that a favourite.

---

## The engineering angle worth a slide: it refuses to guess

This is the most defensible thing about the product and it is unusual enough to lead with.

MenuCaptain repeatedly declines to infer something it could plausibly infer, because the failure
mode of a wrong inference is **silent**. Three examples:

1. **Linking a guest to a person.** When somebody orders as "Taylor" and you have a contact called
   Taylor Whitaker *(fabricated names)*, the app will not merge them. It asks, once, and remembers
   the answer for ever. The database schema itself enforces this — the field recording *how* a
   link was made has no legal value meaning "guessed."
2. **Suggesting what a friend usually orders.** The suggestion is drawn only from meals they ate
   **with you**. Their history with anyone else is not reachable by any part of the system.
3. **"You usually get."** It stays silent until there are two visits and a genuine repeat.
   Ordering two of something once is not a habit, and the app will not call it one.

The through-line: **an inference that is wrong and invisible is worse than no inference.** Most
products in this space make the opposite trade.

---

## The strategic angle: the knowledge nobody can license

Worth leading with for an investor audience, because it emerged from a piece of
due diligence rather than a brainstorm.

We investigated pulling restaurant insight from review platforms and social
chatter. **Every source blocks the useful part**, and not by accident - a review
corpus is the platform's moat, so all of them forbid deriving a lasting insight
from it. Google's terms permit no caching of review content at all. Yelp caps
storage at 24 hours, bars building a derived database, and restricts its
analysis exception to non-commercial use. Foursquare forbids storing, merging or
building derived datasets. Reddit requires a negotiated commercial licence in
the five figures annually and has blocked unauthenticated access outright.

The conclusion redirected the product. **The valuable knowledge about a
restaurant is the part that was never written down**: the signature dish the
menu does not flag, the drink the regulars order by name, the thing they will
make if you know to ask. It cannot be scraped because it is not online, cannot
be licensed because nobody owns it, and cannot be bought by a competitor for the
same reasons.

MenuCaptain now captures both, attached to the dish rather than buried in a
review: a **signature** mark on a menu item, and **off-menu items** held against
the place. Every entry is dated and can be confirmed, because a tip that has
gone stale sends somebody to ask a bartender for something that no longer
exists.

This is the rare feature that is worth something with a single user. Most social
features need a crowd; one good tip about one bar does not.

---

## What deserves a picture

- **Before / after of the core loop.** A photographed paper menu on one side; the same menu as
  structured, searchable, taggable dishes on the other. This is the product in one image.
- **The group vote flow.** Host picks 2–5 places → sends one link → everyone has one vote, or says
  they're not voting → most votes wins, and a tie is drawn at random. Shows the no-account claim rather than stating it.
- **The cost-metered free tier.** A bar capped at ~$2.30 per free user, contrasted with an
  unbounded time-based trial. Makes the unit-economics argument visually in one beat.
- **The "refuses to guess" moment.** A single UI card asking "is this the same person?" with the
  two names side by side. Small, human, and carries the whole design philosophy.
- **The knowledge that is not online.** A menu row with a signature mark beside it, and a
  "Not on the menu" card holding a drink you would only hear about from a regular. Makes the
  moat argument without a word of explanation.
- **Architecture, if the audience is technical.** One HTML file → GitHub Pages; FastAPI on
  Railway; Postgres with row-level security on and no policies, so only the backend can read.

---

## Angles by audience

**Investor.** Category is dominated by public review platforms; the private layer is unbuilt.
Costs are bounded by design — a free user cannot cost more than the tier allows, and every AI
model must have a price registered before it can be called at all. Infrastructure is deliberately
cheap: one static file plus one small backend.

**Operator / team.** Built by one person with an AI pair, shipping multiple versions a day
against real use. The version numbers in this document moved 30+ times in the last fortnight,
each one a real fix found by using the product rather than by testing it.

**Design.** The product's opinions are visible in its details: two typographic tiers so a long
form has a shape; error messages that name the actual reason instead of guessing; and a rule that
no screen may be a dead end — every failure state carries a way out.

**Technical.** Single-file front end. A push translates its code once and sends it, and the file still runs by
itself, so there is no bundler to break. Row-level security enabled with zero policies on every table, so a leaked
public key reads nothing. Every AI model priced in an allow-list that doubles as the billing
guard.

---

## Do not say

- **No real user data, ever.** No account names, no real people from the visit log, no real
  restaurant customer information. Every example here is fabricated and marked.
- **No Stripe identifiers**, price IDs, product IDs or customer references.
- **No hostnames, endpoints, keys or environment variables.** Naming the platforms is fine and
  useful in an architecture slide; the actual backend hostname, database and storage bucket are
  not.
- **Do not quote a user count or revenue figure.** There is no public traction number, and the
  free/paid split is not yet meaningful. Say "in daily real use" and stop.
- **Do not claim store availability.** It is not in the App Store or on Google Play. It is a live
  web app. On iPhone a test version is open to a limited group through TestFlight: say "test version", never "in the App
  Store".
- **Do not present the pricing as final.** $2.99/$19.99 is what is live today; a change is
  prepared but not shipped. Quote only what is live, or omit price entirely.
- **Do not name the AI vendor's commercial terms**, only the model in use.
