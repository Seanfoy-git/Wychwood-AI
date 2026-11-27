# Wychwood Partners website: working context

Rewritten September 2026. The previous version described the site as a
"structured operating system for expressing a methodology" and treated it as
knowledge architecture rather than a marketing site. That framing produced a
site that ranked for nothing and converted nobody. It has been replaced.

Recoverable at `git show d6a9a06:claude.md` if any of it is wanted back.

---

## 1. What this site is for

It is a marketing site for a one-person fractional and interim COO practice.
Its job is to turn people who already know Sean's name into enquiries.

Most people who arrive have come from LinkedIn, an introduction, a newsletter
issue, or a recruiter. Search is not currently an acquisition channel and may
never be the main one. Design every page for the reader who is checking Sean
out before a call, not for a stranger discovering the category.

## 2. What the evidence says

From Google Search Console, 28 days to 8 September 2026. Full detail in
`docs/search-console-findings.md`.

- 138 impressions, 2 clicks, average position 15.6
- CTR is normal for that position, so titles are not the problem
- Impressions are non-zero, so crawling and indexing are not the problem
- `/about` earned both clicks from 24 impressions. The homepage earned none
  from 61
- Brand search is contaminated: Wychwood is a brewery, a fishing tackle brand
  and several unrelated firms
- The only substantive query in the set was "why do you need a fractional coo"
- The topical seed, such as it is, is acquisition and integration

Read that as: the page naming a real person with real numbers is the only one
anyone clicks, and abstract pages earn impressions and nothing else.

## 3. Positioning

The wedge is **physical operations**. Buildings, vehicles, inventory, people.
Every other fractional COO is selling to SaaS. Sean's record is Amazon
Devices, Shift Technologies and Enjoy Technology, and it is the one piece of
ground nobody else is holding.

Two audiences, addressed as separate signposted paths rather than blended:
investors and boards, founders and CEOs. Blending them is what produced the
abstraction the old site was full of.

## 4. Dead ideas. Do not reintroduce these.

The three operating layers (Operational System, Cash & Forecasting,
Leadership Cadence) are gone from the homepage. A three-box taxonomy
describes the work from the consultant's side of the table and reads like a
textbook. `/frameworks/operating-system/` took three impressions in a month.

Also gone: the `DefinedTermSet` schema defining Operational Context Layer,
Company Operating System and Execution Architecture. Invented vocabulary with
no search demand behind it.

Also gone: "Execution discipline for scaling companies" as the headline, and
any sentence about operating resilience, coherence, or model fit.

**Blog-first content is no longer a rejected approach.** The old document
rejected it. Long-tail pages written in the buyer's language are now part of
the plan, starting with acquisition and integration topics.

## 5. The replacement structure

Symptom, then the first move under it. Four fires, not six. The symptom is
not the differentiator, every competitor can name the same symptoms. The move
underneath it is.

Full copy in `docs/homepage-copy.md`. That document is the spec. Where it
disagrees with this file, it wins.

## 6. Proof rules

- Amazon Devices and Enjoy Technology may be named
- **Shift Technologies may be named factually, role and scope only.** No
  claims of personal credit for outcomes. There is live litigation. That
  means no $85M to $700M revenue line anywhere: not on /about, not in the
  AutoDirect case study, not in `public/llms-full.txt`. Removed November 2026
- Case studies are anonymised
- Never present a figure Sean cannot stand behind as his result. A number
  spanning years he was not there for is borrowed credit and will be read as
  such
- `publishDate` must be the date the thing was actually written. Never
  future-dated, never staggered to simulate a cadence

## 7. Voice

Anything published as Sean's words goes through the `sean-writing-voice`
skill. Hard rules, non-negotiable:

- No em dashes. Ever. Comma, full stop, or restructure
- Banned words: delve, tapestry, significant, increasingly, consequently,
  maximise, deep dive
- No tidy wrap-ups: "in conclusion", "ultimately", "the bottom line is"
- No announced structure ("two things I'd do", "first / second / third")
- No rule-of-three as a device
- Vary paragraph length deliberately. Even rhythm is the loudest tell
- No slop sentences. Every line must be capable of being false. If it cannot
  be false it carries no information and comes out
- Plain word over fancy word. Verb over nominalisation

## 8. Technical

Astro, Tailwind v4 via `@tailwindcss/vite`, MDX content collections,
deployed on Vercel. Static-first, no backend.

- `BaseLayout.astro` shell, `InsightLayout.astro`
- Collections: `insights`, `frameworks`, `case-studies` (`src/content/config.ts`).
  `frameworks` has no pages of its own since November 2026: its two
  entries render inside /services/operational-systems/ and
  /services/leadership-cadence/
- Retired November 2026 (crawled but not indexed by Google, or duplicates),
  each 301'd in both redirect files: /frameworks/* to the matching
  /services/ page, forecasting-discipline to /services/forecasting-frameworks/
  (its text duplicated /insights/cash-after-raise/), crisis-operations-
  restructuring to /case-studies/, execution-discipline and q2-plans-die to
  /services/leadership-cadence/, board-pack-diagnostic to
  /insights/metric-disagreement/, founder-bottleneck to /fractional-coo/.
  Recoverable from git history if any of it is wanted back
- `case-studies` has an optional `order` field controlling display order.
  Index sorts on it, falling back to publishDate
- Insights index tie-breaks on title, because nine posts share a date
- `draft: true` is filtered by both the index and `getStaticPaths`, so a draft
  cannot reach the site
- Schema components in `src/components/`. Canonical entity ids are
  `https://wychwood-partners.com/#org` and `.../#sean-foy`. Keep them
  consistent across every file that emits JSON-LD
- Redirects live in both `astro.config.mjs` and `vercel.json`
- `vercel.json` sets `trailingSlash: true`, so `/about` 308s to `/about/`.
  Every internal link must end in `/`. A link without it costs a redirect
  and shows up in the Ahrefs audit
- The `#org` node is typed `Organization`, not `ProfessionalService`.
  ProfessionalService is a LocalBusiness subtype and Google then demands a
  street address. Services sit under `hasOfferCatalog`
- `<title>` comes from `pageTitle()` in `src/lib/site.ts`: "X | Wychwood
  Partners" if that fits in 60 characters, otherwise X alone. No em dash
  separators. Collections accept optional `seoTitle` and `seoDescription`
  for search only; the visible headline and standfirst stay as `title` and
  `description`. Keep meta descriptions at 155 characters or fewer
- Analytics is Cloudflare Web Analytics (cookieless), added November 2026.
  The domain is DNS-only on Cloudflare, so automatic injection cannot work
  and the beacon sits in `BaseLayout.astro`. The old Plausible tag is dead
  (trial lapsed May 2026, site deleted October). Do not restore it

Design tokens are CSS custom properties: brand-anchor, brand-accent, surface,
surface-elevated, surface-subtle, border, text, text-muted.

## 9. Current state, September 2026

Uncommitted in the working tree:

- Schema entity links fixed, bogus `SearchAction` removed
- All publish dates re-set to actual commit dates
- `order` added to case studies to preserve display order after re-dating
- Homepage "Latest" label moved to the genuinely latest post
- New draft case study: `channel-conflict-online-fulfilment.mdx`,
  `draft: true`, complete and awaiting sign-off

None of it has been built. Run `npm run build` before pushing.

Open, needing Sean:

- Pin the paid diagnostic to one duration. "Two to four weeks, fixed fee"
  contradicts itself
- Client quotes. The site carries no other person's voice anywhere
- ~~What happens to `/frameworks`~~ Settled November 2026: folded into the
  services pages, see §8

## 10. Working documents

- `docs/homepage-copy.md`: the homepage spec. Authoritative
- `docs/search-console-findings.md`: the search data and what it means

## 11. Standing rules for content

- Every sentence must be capable of being false
- Concrete beats abstract every time. A number, a date, a name
- Do not restate the reader's own situation back to them
- If a claim needs a hedge propping it up, verify it or cut it
