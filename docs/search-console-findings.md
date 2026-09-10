# Search Console, 28 days to 8 Sept 2026

Ground truth, replacing guesswork.

    Clicks           2
    Impressions      138
    CTR              1.4%
    Avg position     15.6

CTR is roughly what position 15.6 pays, so titles and snippets are not the
problem. Impressions are not zero, so crawling and indexing are not the
problem. Google knows the site and has almost nothing to serve it for.

## Pages

    /about/                                24 impressions   2 clicks
    /                                      61               0
    /insights/acquisition-first-100-days/  22               0
    /fractional-coo/                       17               0
    /insights/learning-without-drift/      12               0
    /contact/                              10               0
    /insights/board-pack-diagnostic/        7               0
    /services/operational-systems/          7               0
    /frameworks/operating-system/           3               0
    /services/forecasting-frameworks/       3               0

Caveat before anyone builds on this: those ten pages sum to 166 impressions
against a stated total of 138. The two views were probably captured on
different date ranges or with a filter left on. Re-pull both with the range
matched before treating the page numbers as exact. The shape holds either way.

/about is the only page earning clicks. The homepage takes the most
impressions and earns none. Small numbers, so this is suggestive rather than
proven, but it points the same way as everything else: the page naming a
person with real companies and real numbers is the one people click.

/frameworks/operating-system took 3 impressions in a month.

## Queries

    wychwood                                   4
    woodhouse partnership                      3
    why do you need a fractional coo           2
    yes                                        1
    how do corporate development teams
      prioritize acquisition targets?          1
    [a long pasted persona prompt, see below]  1
    wychwood capital partners                  1
    wychwood media                             1
    wychwood design                            1
    wychwood logo                              1

Three things in here.

Brand search is contaminated. "wychwood design", "wychwood logo", "wychwood
media", "wychwood capital partners" and "woodhouse partnership" are people
looking for other companies. Wychwood is a brewery, a fishing tackle brand
and several unrelated firms. The brand term is not available and brand search
is not a channel.

One real query in the whole set: "why do you need a fractional coo". The one
page built to answer a question people actually ask is the one page picking
up a question people actually ask.

Two queries are conversational rather than typed. One is a full sentence
about corporate development teams prioritising acquisition targets. The other
is a pasted persona prompt, several hundred words of "i am a chief executive
officer... my main pain points...", ending in a request for demand sensing
vendors with peer reviews and case studies. That is an LLM prompt reaching
Google, not a person at a keyboard. Tiny volume, but llms.txt and the crawler
permissions in robots.txt are doing something.

## What this changes

The topical seed is acquisition and integration, not fractional COO.
acquisition-first-100-days is the second most-shown page on the site and the
only substantive query in the set is a corporate development question. The
multi-acquisition-integration case study backs it. Long-tail content should
start there rather than on COO definitional pages.

The homepage rewrite now has evidence behind it rather than argument.
