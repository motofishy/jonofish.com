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
```

## What the build enforces

The deploy workflow runs `npm run check:content` before building. A published post (no `draft: true`) with any error fails the build, and the live site stays on its previous version. Drafts are checked and reported but never block a deploy. Warnings never block.

## Changing the rules

The rules are meant to evolve as posts get written and reviewed.

- When Jon corrects the voice, a phrase, a structure or an SEO call during a review, add it to the right file here (and to the checker if it can be checked mechanically) in the same change, and log it below.
- New tags: add a label in `src/lib/tags.ts`. The checker reads its tag list from there.
- New banned or watch words: add them to the lists in both `anti-ai.md` (section 4) and `scripts/check-content.mjs` (`BANNED` or `WATCH`).
- After changing the checker, run `npm run check:content` to make sure existing published posts still pass.

## Change log

Newest first. One line per change to the rules.

- 2026-12-13: Initial voice guide, anti-AI sweep, SEO checklist and checker.
