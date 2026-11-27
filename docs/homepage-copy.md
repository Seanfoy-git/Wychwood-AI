# Homepage rewrite: copy deck (v2)

Supersedes v1. The three operating layers are gone. Four fires with a real
first move under each, taken from the case studies rather than invented.

Anything marked **[SEAN]** needs a real answer before it ships. Do not invent
a substitute.

Decisions this is built on:
- Shift Technologies named, stated factually. Role and scope only. No claims
  of personal credit for outcomes. Litigation is live.
- Engagement shape published. No rates, no fees.
- Investors and founders addressed as two signposted paths, not blended.

---

## 1. Hero

**Eyebrow**

    Fractional · Interim · Operating partner

**H1**

    A COO for businesses that run on physical operations.

**Standfirst**

    I'm Sean Foy. I run operations for companies whose growth depends on
    buildings, vehicles, inventory and people, not just software. Amazon
    Devices, Shift Technologies, Enjoy Technology. One to three days a week,
    or full time for a fixed period.

**One CTA, straight to the calendar**

    Book an intro call
    25 minutes. No preparation needed.

Kill the second hero button. "See how we work" competes with the only action
that matters, and "Book a call" currently routes to /contact rather than the
calendar, which is worse than having no button.

**Proof strip under the CTA**

    Amazon Devices
    Built the rest-of-world supply chain from nothing to 17 countries.
    First non-US executive in the organisation.

    Shift Technologies
    Operations leadership from Series B through IPO. Eight reconditioning
    facilities across four states, around 1,000 people.

    Enjoy Technology
    Same-day field operations in 51 US cities, plus the UK launch.

Photo of Sean top right, replacing the three-box stack. A named person with a
face converts this page. Three grey boxes do not.

---

## 2. The four fires

Straight after the hero. This replaces both "Signs your operating system is
starting to break" and the three-layer section, which were saying the same
thing twice in different registers.

Four, not six. Every competitor can name the same symptoms, so the symptom
isn't the differentiator. The move underneath it is.

    ### You can't see past six weeks of cash.

    A 13-week forecast, rebuilt weekly, with the trigger points agreed before
    you reach them rather than argued about when you do. Your team runs it,
    not me, so it still works after I've gone.

    ### Revenue is up and margin is going the wrong way.

    Unit economics per site and per channel. Blended numbers are where this
    hides. Then a contribution threshold that has to close before anything
    gets more money or more people.

    ### The second site is nothing like the first.

    A written launch sequence: buildout, licensing, staffing, and the margin
    threshold a site clears before it opens. Expansion gets gated on
    operating readiness, not on demand.

    ### Every decision still comes back to you.

    We write down who owns which number and who decides what. Not a RACI. A
    one-page list people actually use. Then a weekly review where decisions
    get closed instead of reopened.

Sourcing, so these can be checked rather than trusted:

- 13-week forecast and liquidity trigger points: crisis-operations-restructuring
- Contribution and productivity thresholds gating spend and rehiring: same
- Launch sequence and site-level margin governance: scaling-multi-state-auto-platform
- "Gated on operating readiness, not demand": adapted from
  same-day-field-operations-platform, which gates on service reliability and
  inventory velocity rather than marketing demand
- Explicit ownership, fixed timelines, one performance language:
  multi-acquisition-integration

**[SEAN]** These are your moves as the case studies describe them, not as you
would say them out loud. Correct the wording. The specific numbers (13 weeks,
one page) are the part that makes this work, so replace them with different
specifics rather than removing them.

**[SEAN]** Deliberately left out: the Shift figure of six months to under 90
days on new market launches. It's an operations metric rather than a revenue
outcome, so it may be fine, but it reads as personal credit for a Shift
result and I'm not going to put it on the homepage without you deciding that.
The case study can carry it either way.

---

## 3. The split

Below the fires, once the reader recognises themselves.

**Card A**

    You're an investor or a board member

    Reporting has stopped keeping up with the company. Integration is behind
    plan. Nobody agrees on the numbers in the pack.

    I come in as an operating partner or interim COO, make the numbers
    reliable, and give the board something it can govern from.

    → How I work with investors

**Card B**

    You're a founder or CEO

    You hired good people and the decisions still come back to you. Plans
    hold for a quarter then fragment.

    I install the operating structure underneath the business so the team can
    run it without you in every meeting.

    → How I work with founders

Both need real destination pages. /investors/ and /founders/, each a proper
page so it can rank and be linked independently.

---

## 4. How engagements work

The section the site is missing entirely, and the one buyers look for. Shape
only, no numbers, per Sean's call.

    **Fractional**
    One to three days a week, ongoing. For a company that needs the
    capability before it can justify the hire.

    **Interim**
    Full time, defined period. For a gap in the seat, or a transition that
    needs someone accountable from day one.

    **Operating partner**
    Engaged by the investor rather than the company, across the hold period.

    **How it starts**
    A call first, no charge. I'll tell you whether I think I can help, and
    if I can't I'll say so.

    If it looks like a fit, the first piece of work is a short diagnostic.
    Two to four weeks, fixed fee. You get the findings in writing at the end
    of it whether or not we carry on, and if we do carry on the fee comes
    off the engagement.

    **Minimum term**
    Three months. Under that nobody can change anything. Shorter only for a
    defined piece of work with a clear edge to it.

    **How it ends**
    On a date, when the objectives are met, or when you hire a permanent COO.
    If it's the last one, I'll help you hire them.

The ending options are worth their space. The quiet fear about fractional
executives is that they settle in and never leave, and saying you'll help
hire your own replacement kills it in one line.

**[SEAN]** Pin the diagnostic to one duration before this ships. A range
next to the words "fixed fee" reads as an opening position, and you will
spend the first call defending it rather than talking about the business.

---

## 5. Proof

Move the case studies up. They're four clicks deep and they are the best
thing on the site.

Settled. Case studies are anonymised. Employers are named where they are
biography rather than client work: /about, and the homepage proof strip.
Shift Technologies is named factually, role and scope only, no claims of
personal credit for outcomes, because the litigation is live.

Yes, that means someone who reads both pages can work out who "AutoDirect"
is. Sean has heard the argument and made the call. Do not reopen it.

The lead case study is now channel-conflict-online-fulfilment, order 1, live.
It is the only proof point on the site that is a Wychwood engagement rather
than a former employer, and the only one carrying a before and after number.

### Testimonials

First one landed 10 September 2026, from Jimmy Douglas, Founder & CEO of
Plug. It is live on /about and stored in `src/data/testimonials.ts`. Add
more to that array and they appear wherever the component is used.

The homepage rebuild should carry one, directly under the proof strip. Use
the `pull` variant there, which shows only "He combines deep experience with
a willingness to roll up his sleeves and do the work alongside you." The full
quote stays on /about.

Two rules on these. Store and display them verbatim, never edited to read
better. And no `Review` schema: Google does not show review rich results for
a business reviewing itself, and marking it up invites a manual action for
nothing.

Sean is chasing more.

---

## 6. Cut from the current homepage

- The hero paragraph about operating resilience, coherence and model fit.
  Nothing in it could be false.
- "Healthy growth companies do not scale in a straight line." Same problem.
- The whole "Execution holds when three operating layers align" section.
- The `DefinedTermSet` schema block defining Operational Context Layer,
  Company Operating System and Execution Architecture. Invented vocabulary
  with no search demand behind it.
- The FAQ block. It duplicates /fractional-coo/ almost word for word, so the
  two pages compete for the same queries. Keep the schema on the dedicated
  page.
- The two hardcoded insight cards. Pull the two most recent from the
  collection or this goes stale again on the next publish.

---

## 7. Site-wide, same pass

- One CTA in the header. Not "Contact" and "Book an Intro Call" together.
- /contact adds a click and holds two links the header already has. Fold it
  into the footer or give it a job.

---

## 8. Open, not decided

/frameworks is three pages built on the three operating layers, and most of
the insights posts lean on them. Killing the layers on the homepage leaves a
third of the site arguing for a structure the front door no longer uses.

Options, roughly in order of effort: leave /frameworks alone for now and
accept the mismatch; rewrite the three framework pages around the same
symptom-and-move shape; or fold them into the services pages and drop the
section. Not decided. Do not let this block the homepage.
