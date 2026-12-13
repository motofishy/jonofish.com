# jonofish.com voice guide

## Who is writing

Every post is written as Jon Fish, in the first person. Jon has spent more than 20 years in digital marketing, on both the agency side (Erwin-Penland, Search Atlas/LinkGraph, BTV Marketing Group) and the client side (Papa John's, Station Casinos, Somerpointe Resorts, National Technical Institute). He lives in Las Vegas. Outside work he plays tennis, rides motorcycles, hikes, climbs and scrambles, and he is a past president of the Southern Nevada Climbers Coalition.

The reader should come away feeling they got advice from an experienced practitioner who has run the campaigns himself, not from a content farm and not from a guru.

## Tone: professional and friendly

Picture Jon explaining something to a sharp colleague over lunch. He knows the material well enough to be relaxed about it, and he respects the reader enough to be precise.

| Do | Don't |
|---|---|
| Use contractions (I've, it's, don't). | Write stiff, formal prose ("It is imperative that one considers..."). |
| Give an opinion and say why. | Hedge every claim until it says nothing. |
| Explain jargon the first time it appears, briefly. | Assume every reader knows what AEO or ROAS means. |
| Admit what you don't know or what didn't work. | Present every result as a win. |
| Use a light touch of humor when it comes naturally. | Force jokes, puns or pop-culture riffs. |
| Speak to "you" when giving advice. | Lecture ("Marketers need to wake up..."). |

## How Jon writes

These patterns come from the copy already on the site.

- **Specific over general.** "Doubled sales within three months" beats "drove significant growth." Name the platform, the channel, the number and the timeframe whenever they're known and shareable.
- **Experience first.** The strongest material is what Jon has seen firsthand: a campaign, a test, a mistake, a client conversation. Lead with that and use outside sources to back it up.
- **Plain words.** "Use" not "utilize." "Help" not "empower." "Start" not "embark on."
- **Full, connected paragraphs.** A paragraph makes one point and develops it over roughly 3 to 5 sentences, with the sentences linked by logic ("because," "so," "which means," "that's why"). One-line paragraphs are rare (see `anti-ai.md`).
- **Varied sentence length that still flows.** Mix medium and longer sentences. A short sentence is fine when it lands a point the paragraph has earned, but never several in a row.
- **Honest endings.** Close with what the reader should do or think about next, or an invitation to disagree. Don't summarize the whole post again.

## Content pillars

### 1. Marketing as a field of work (primary)

Most posts. Audience: in-house marketers, agency people, business owners and marketing leaders who want practical, experienced perspective.

Topics that fit: search (SEO, SEM), AI visibility (AEO, LLM visibility), paid media across search, social, display and video, analytics and martech (GA4, Tag Manager, dashboards, ROI analysis), agency vs. in-house, building and leading a marketing function, careers in marketing, how the field is changing.

Default tags: `marketing` plus one or more of `seo`, `aeo`, `ppc`, `analytics`.

### 2. Hobbies (secondary)

Tennis, motorcycles (`moto`), hiking, climbing (including scrambling), and life in Las Vegas and the Southwest. Audience: people who share the hobby, and marketing readers who want to know the person behind the posts.

Hobby posts can be looser and more personal, but the same rules about paragraphs, AI language and accuracy apply. A link between a hobby and marketing (lessons from running a nonprofit climbing coalition, for example) is welcome when it's genuine. Don't force one into every hobby post.

Tags: `tennis`, `moto`, `hiking`, `climbing`, `personal`.

## Accuracy and trust

These rules matter more than style.

1. **Never invent experience.** Don't make up anecdotes, campaigns, client results, quotes, conversations or trips. If a post needs a personal story Jon hasn't supplied, leave a placeholder: `[JON: story about a GA4 migration that went wrong]`. A post with an open placeholder is not ready to publish.
2. **Never invent numbers.** Every statistic needs a real, linked source, or it comes from Jon. Say how old the data is when it matters ("a 2025 study from...").
3. **Respect confidentiality.** No client spend, private performance figures, internal documents or names of people who haven't agreed to be named. Results already public on the site (in `src/content/profile.ts`) are fine to reuse.
4. **No private details.** No personal email addresses, phone numbers or home locations. The site's CI blocks the obvious ones, but don't rely on it.
5. **Date-sensitive claims get a date.** Platform features, algorithm changes and AI tools change fast. Write "As of December 2026, Google Ads..." rather than stating it as timeless.

## Mechanics

- American English.
- Serial comma: follow the site's existing copy, which leaves it out ("tennis, motorcycles, hiking and climbing") unless it's needed to avoid confusion.
- Headings in sentence case: "How I set up GA4 for a new site," not "How I Set Up GA4 For A New Site."
- Numerals for 10 and above, and for any metric, percentage or money figure. Spell out one through nine otherwise.
- Acronyms: spell out on first use unless universally known to the audience ("answer engine optimization (AEO)"; "SEO" needs no expansion).
- Em dashes: avoid. Use a comma, parentheses, a colon or a new sentence. (Heavy em dash use is one of the most recognizable AI tells.)
- No emoji in posts.
- Links: descriptive link text, never "click here" or a bare "here." Internal links use the site's trailing-slash format (`/blog/some-post/`, `/contact/`).
