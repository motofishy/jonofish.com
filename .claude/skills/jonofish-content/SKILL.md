---
name: jonofish-content
description: Voice, SEO and anti-AI rules for writing, editing or reviewing blog posts and page copy on jonofish.com. Use whenever drafting, outlining, rewriting, auditing or publishing a post in content/posts/ about marketing (SEO, AEO, paid media, analytics, careers) or Jon's hobbies (tennis, motorcycles, hiking, climbing), when changing site copy in src/content/, or when asked to check a post for SEO or AI-sounding language.
---

# jonofish.com content

The rules live in `docs/content/`. Read all four files before writing or reviewing anything:

- `docs/content/README.md`: the seven-step workflow, what the build enforces, and how to change the rules.
- `docs/content/voice.md`
- `docs/content/anti-ai.md`
- `docs/content/seo.md`

Run the checker with `npm run check:content -- content/posts/<slug>.md` (or `node scripts/check-content.mjs <file>` without installing dependencies).

Pushing to `main` deploys the live site. Keep new posts at `draft: true` and only publish or commit when Jon says to.

When Jon gives feedback on voice or SEO during a review, propose the matching rule change to `docs/content/` (and the checker, if it's mechanical), plus a change log line in `docs/content/README.md`. Keeping the rules current is part of the job.

For page copy in `src/content/profile.ts` and `src/content/site.ts`, apply the voice and anti-AI rules but skip the length and keyword checks.
