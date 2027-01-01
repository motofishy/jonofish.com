# Content rules for jonofish.com

This folder is the single source of truth for how posts on jonofish.com are written and checked. Claude Code reads it through the project skill in `.claude/skills/jonofish-content/`, and Jon's local copy of that skill pulls these files from `main` before every use, so a change merged here takes effect everywhere.

| File | What it covers |
|---|---|
| [voice.md](voice.md) | Who's writing, tone (professional and friendly), content pillars, accuracy rules, mechanics |
| [anti-ai.md](anti-ai.md) | The anti-AI sweep: paragraph shape, hollow declaratives, AI structures, vocabulary, formatting |
| [seo.md](seo.md) | How the site uses front matter, the brief, automated and manual SEO checks |
| [`scripts/check-content.mjs`](../../scripts/check-content.mjs) | The automated checker (`npm run check:content`) |

## How a post gets made

Every post goes through all seven steps.

1. **Brief.** Pillar (marketing or hobby), reader, primary keyword or question, search intent, angle, Jon's own material (stories, results, opinions), and internal links to and from existing posts. Never fill gaps with invented experience.
2. **Outline.** Sentence-case H2s, each with the point it makes and the concrete detail behind it. Share it before drafting a long post.
3. **Draft** in `content/posts/<slug>.md` with `draft: true`, following `voice.md`. Where a story or number from Jon is needed and missing, write `[JON: what's needed]`.
4. **Automated check.** `npm run check:content -- content/posts/<slug>.md`. Fix every error. Fix each warning or note why it stays.
5. **Anti-AI sweep.** Go through `anti-ai.md` sections 1 to 7 by hand, especially the read-aloud test and the specificity check. Rewrite whole sentences, then re-run step 4.
6. **SEO sweep.** Go through the manual checklist in `seo.md`.
7. **Review with Jon.** Share the draft, the checker's stats line, any warnings left in place and why, open `[JON: ...]` placeholders, sources for external facts, and older posts that should link to this one. Remove `draft: true` only after Jon approves.

Front matter:

```markdown
---
title: "Sentence-case title, 30 to 60 characters"
date: YYYY-MM-DD
summary: "Meta description, 120 to 160 characters, written as a real sentence."
tags: [marketing, seo]
keyword: primary keyword phrase
draft: true
---

Post body, ending with the call to action.

## Frequently asked questions

### A question a reader would ask?

A direct answer first, then the detail, in about 40 to 90 words.
```

## What the build enforces

The deploy workflow runs `npm run check:content` before building. A published post (no `draft: true`) with any error fails the build, and the live site stays on its previous version. Drafts are checked and reported but never block a deploy. Warnings never block.

## Scheduling posts

A post dated in the future is scheduled. The site hides it until a build runs on or after its date, and the deploy workflow rebuilds every morning (about 5 a.m. Las Vegas time), so a scheduled post goes live on its date with no further action. To schedule a series:

- Default cadence is one post every three days.
- Remove `draft: true` only after Jon approves the post. A scheduled post is checked as published, so it must have no errors.
- A post may link to a later-dated post only once that post is live. The checker errors on a link to a post that is dated after the linking post and not yet published, since it would be broken on the day the earlier one goes live.
- After the later posts are live, go back and add forward links from the earlier ones if useful.
- Post pages show up to three related posts automatically (most shared tags, then newest), and the services page lists related reading per service from `reading` in `src/content/services.ts`. Both only show posts that are live, so a scheduled post can be listed in `reading` ahead of time. In-body links still matter more: when a new post goes live, add 1 or 2 contextual links to it from older posts.
- GitHub pauses scheduled workflows in a repo with no commits for 60 days. If posts are scheduled that far out, push a small commit or run the workflow by hand.

## Changing the rules

The rules are meant to evolve as posts get written and reviewed.

- When Jon corrects the voice, a phrase, a structure or an SEO call during a review, add it to the right file here (and to the checker if it can be checked mechanically) in the same change, and log it below.
- New tags: add a label in `src/lib/tags.ts`. The checker reads its tag list from there.
- New banned or watch words: add them to the lists in both `anti-ai.md` (section 4) and `scripts/check-content.mjs` (`BANNED` or `WATCH`).
- After changing the checker, run `npm run check:content` to make sure existing published posts still pass.

## Change log

Newest first. One line per change to the rules.

- 2027-01-01: Internal linking pass. Links to later-dated posts are allowed once the target is live (checker updated). Added automatic related posts on post pages and per-service related reading on /services/, plus contextual links across the existing posts.
- 2026-12-29: Added table rules (seo.md, "Tables") and checker table checks, after Jon flagged the ownership checklist table as hard to read. Site CSS now styles all post tables with borders, padding and a header row.
- 2026-12-13: Every post needs a "Frequently asked questions" section (3 to 6 questions); the site turns it into FAQPage schema and the checker errors without it. Added FAQs to all six existing posts.
- 2026-12-13: After each deploy, IndexNow tells Bing about posts that went live that day and pages the push changed (scripts/indexnow.mjs). Search Console has no API for indexing requests, so request indexing there by hand.
- 2026-12-13: Checker's slug-keyword check now counts three-letter terms (SEO, AEO, GEO, PPC) and skips filler words.
- 2026-12-13: Added scheduled publishing (future-dated posts, daily rebuild) and a checker rule that post-to-post links point at posts live by the same date.
- 2026-12-13: Initial voice guide, anti-AI sweep, SEO checklist and checker.
