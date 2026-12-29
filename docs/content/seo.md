# SEO checklist for jonofish.com posts

How the site uses a post (from `src/app/blog/[slug]/page.tsx` and `src/app/layout.tsx`):

- `title` becomes the page's `<title>`, the `<h1>`, the Open Graph title and the BlogPosting `headline`. There is **no** " | Jon Fish" suffix added, so the title alone is what shows in search results.
- `summary` becomes the meta description, the Open Graph description and the post card text on `/blog/`.
- The file name (minus `.md`) is the slug, and the URL is `/blog/<slug>/`. The canonical tag and sitemap are built automatically.
- BlogPosting structured data (headline, description, datePublished, author) is added automatically.
- The body's headings get IDs and anchor links automatically.

## Before writing: the brief

Every post starts with a brief (see `README.md`). The SEO parts:

1. **Primary keyword or question.** One phrase a real person would type or ask, e.g. "how to set up GA4 conversions." Put it in the front matter as `keyword:` (the site ignores the field; the checker uses it).
2. **Search intent.** Informational, how-to, comparison or opinion. The format must match: a how-to needs steps, a comparison needs a clear verdict.
3. **What already ranks.** Look at the current top results and AI answers for the keyword. The post needs an angle they lack, usually Jon's firsthand experience.
4. **Secondary terms.** Two to five related phrases to cover naturally (not to stuff).
5. **Internal links.** Which existing posts and pages this should link to, and which existing posts should link back to it.

Hobby posts still get a keyword, but it can be loose ("beginner rock climbing at Red Rock") and the brief can be shorter.

## Automated checks (`npm run check:content`)

| Check | Rule | Level |
|---|---|---|
| Title length | 30 to 60 characters | warn outside range, error over 70 |
| Summary length | 120 to 160 characters | warn outside range, error under 70 or over 200 |
| Slug | lowercase letters, numbers, hyphens; 60 characters or fewer; no dates; no more than about 6 words | error if invalid characters, warn otherwise |
| Front matter | `title`, `date` (YYYY-MM-DD), `summary`, at least one tag | error |
| Tags | from the known list in `src/lib/tags.ts` | warn on a new tag (fine if intended) |
| Keyword | present in title, summary, first 100 words, at least one H2, and slug | warn for each miss |
| Keyword density | under about 2.5% | warn |
| Body H1 | none (the page already renders the title as H1) | error |
| Heading order | no skipped levels (H2 then H4) | warn |
| H2 count | at least 2 for posts over 600 words | warn |
| Length | marketing posts 800+ words; hobby posts 400+ | warn |
| Internal links | at least 1 (another post, `/blog/`, `/experience/` or `/contact/`) | warn |
| Internal link format | trailing slash (`/contact/`, not `/contact`) | warn |
| Images | every image has alt text | error |
| Link text | no "click here," "here," "this link," "read more" | warn |
| Long sentences | more than 35 words | warn |
| Placeholders | no `[JON:`, `TODO`, `TK` or `lorem` left | error |
| Tables | header row plus `|---|` separator; same cell count in every row; no empty cells; 2 to 4 columns; 2+ rows; headers 5 words or fewer, no formatting; cells about 25 words or fewer, no `<br>`; a lead-in paragraph above | error on a missing separator, mismatched row or empty cell; warn otherwise |
| FAQ section | `## Frequently asked questions` with 3 to 6 `### Question?` entries, each answered | error if missing, under 3, or a question has no answer; warn on answers under 25 or over 120 words |

## FAQ section

Every post ends with a `## Frequently asked questions` section. Each `### Question?` heading under it, with the paragraph(s) below it as the answer, becomes an entry in the post's FAQPage structured data automatically (`extractFaqs` in `src/lib/posts.ts`). Readers and AI search tools see the same text, so write it for both:

- 3 to 6 questions a real buyer or reader would ask, phrased the way they'd type them. People Also Ask results and questions Jon hears from clients are the best sources.
- Answer in the first sentence, then add the detail, in about 40 to 90 words and at least two sentences. An answer should make sense quoted on its own, without the rest of the post.
- Answers repeat facts from the post; they never add claims, numbers or experience the post doesn't support.
- The last question is usually how to get help, with a link to `/contact/`. The normal closing call to action stays at the end of the post body, just above the FAQ.
- The FAQ heading doesn't count toward the H2 limit.

## Tables

Use a table only when every row answers the same questions, such as a checklist of accounts, a comparison of options or a list of settings. If the content is a sequence of steps or ideas that build on each other, write it as a list or prose instead. The site styles every table the same way (borders, padded cells, a highlighted header row, shaded alternate rows, a bold first column, and sideways scrolling on phones), so write plain Markdown and never add inline HTML or styling.

- **Lead in first.** Put a sentence or short paragraph above the table that says what it shows and how to use it. Don't place a table directly under a heading.
- **First column is the label.** It names the thing each row is about ("Google Ads", "Domain name"). The site bolds it, so keep it short: one to four words.
- **2 to 4 columns.** More than four is cramped on a phone. Split a wide table in two, or move the extra detail into prose.
- **Short, parallel headers.** Five words or fewer, sentence case, no bold or code. Every column has a header.
- **Short cells.** About 25 words at most and one idea per cell, with the same phrasing pattern down each column (for example, every "How to check" cell starts with the action). No line breaks, bullet lists or multiple sentences crammed into a cell; if a cell needs that, the detail belongs in the text.
- **No blanks.** Every row has a value in every column. Write "None" or "Not applicable" when that's the honest answer.
- **At least two rows.** A one-row table should be a sentence.
- **Follow up after.** A short paragraph after the table can tell the reader what to do with what they found.

## Manual checks

These need judgment, so go through them by hand.

**Search intent and answer-first structure**
- [ ] The first paragraph tells the reader what the post answers and why Jon is worth listening to on it. No throat-clearing intro.
- [ ] Where a section answers a question, the direct answer comes in its first one or two sentences, then the detail. This helps featured snippets and AI answers (AEO) as well as readers.
- [ ] Question-style H2s are used where they match how people actually search ("How long does GA4 take to show data?"). Don't force every heading into a question.

**Experience and trust (E-E-A-T)**
- [ ] The post shows firsthand experience: something Jon did, saw, tested or decided.
- [ ] Every statistic links to its original source, not a blog that quoted it.
- [ ] Time-sensitive claims are dated.
- [ ] Nothing in the post is invented (see `voice.md`, Accuracy and trust).

**Title and summary**
- [ ] The title promises exactly what the post delivers. No clickbait, no "ultimate guide" unless it really is one.
- [ ] The keyword sits near the start of the title when that reads naturally.
- [ ] The summary reads as a real sentence that would make someone click, not a keyword list.

**Links**
- [ ] 2 to 4 internal links where they help the reader.
- [ ] External links go to primary or authoritative sources (Google documentation, original studies, official platform announcements).
- [ ] Noted which older posts should be updated to link to this one.

**Structure and readability**
- [ ] Paragraphs follow `anti-ai.md` section 1.
- [ ] Headings are descriptive enough that skimming them alone outlines the post.
- [ ] Lists and tables are used for truly list-like or tabular content (steps, comparisons, settings), and tables follow the "Tables" rules above.

**Cannibalization**
- [ ] No existing post targets the same keyword. If one does, update that post instead or pick a different angle and keyword.
