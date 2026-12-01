# jonofish.com: starter site design

Date: 2026-11-30
Status: approved by Jon 2026-11-30

## Goal

A professional personal site for Jon Fish that leads with 20+ years of digital
marketing experience, gives him a blog for industry commentary (and the
occasional hobby post), and lets people contact him without exposing his email
address. Personal interests are present but secondary.

## Decisions already made

| Topic | Decision |
|---|---|
| Hosting | GitHub Pages, repo `motofishy/jonofish.com` (public), deployed by GitHub Actions on push to `main` |
| Framework | Next.js 16 static export (`output: "export"`, `trailingSlash: true`), TypeScript, Tailwind 4 |
| Domain | jonofish.com (Cloudflare DNS, records set to DNS only), verified on GitHub |
| Visual direction | **B · Topo Slate**: dark slate background, subtle topographic contour texture, trail-marker orange accent |
| Structure | One scrolling home page + Blog pages + a separate Contact page |
| Blog | Markdown files in the repo; posts carry tags |
| Hobbies | Compact "Outside work" strip, order: **tennis, motorcycles, hiking, climbing** |
| Contact | Hosted form service with CAPTCHA, forwarding to Jon's Gmail address |

## Pages and routes

| Route | Content |
|---|---|
| `/` | Home: Hero, Experience, What I do, Latest writing, Outside work, footer |
| `/blog/` | All posts, newest first, with tag filter chips |
| `/blog/<slug>/` | Single post |
| `/blog/tag/<tag>/` | Posts with that tag (static pages so filtering works without JavaScript and each tag page is indexable) |
| `/contact/` | Contact form |
| `/contact/thanks/` | Confirmation after a successful send |
| 404 | Styled not-found page with links home and to the blog |

Header nav on every page: Experience (home anchor), Blog, Outside work (home anchor), Contact (button).

## Home page sections

1. **Hero:** eyebrow "Digital marketing · 20+ years · Las Vegas", name, current role, the "Working to help grow businesses I believe in" pitch, round photo with orange ring, buttons "Get in touch" (to /contact/) and "Read the blog".
2. **Experience:** vertical timeline. The four most recent employers show by default; a "Show earlier roles" toggle reveals the rest. Back-to-back roles at the same company are grouped under one employer (Papa Johns 2009–2014). Non-contiguous stints stay separate entries in date order (LinkGraph.io 2020–21 sits between the two Somerpointe roles; LinkGraph returns in 2024). Each entry: title, company, dates, location, optional bullets.
3. **What I do:** three cards: Search (SEO, SEM, local), Analytics & ROI, Paid media. Copy is drawn from his LinkedIn specialties.
4. **Latest writing:** newest three posts as cards (tag, title, date, reading time) plus "All posts". **The blog must always have at least one published post**: Next.js 16 static export refuses to build a dynamic route with no pages (verified 2026-11-30). The site launches with one short welcome post that Jon approves.
5. **Outside work:** four tiles in priority order (tennis, motorcycles, hiking, climbing), each with a photo and one line. Tiles link to that hobby's tag page once posts exist.
6. **Footer:** contact prompt, LinkedIn link, copyright.

## Content model

Content is kept separate from layout so updating it never means touching components.

- `src/content/profile.ts`: name, headline, summary, location, links, specialties, hobbies (ordered list with label, blurb, image path).
- `src/content/experience.ts`: typed list of roles (company, title, start, end or present, location, bullets). Seeded from the LinkedIn export (`Profile.pdf`).
- `content/posts/*.md`: one file per post with front matter:
  ```yaml
  ---
  title: "Post title"
  date: 2026-12-01
  summary: "One-sentence description for cards and search results."
  tags: [marketing]
  draft: false
  ---
  ```
  Posts with `draft: true` are skipped at build time. Every post needs at least one tag (the build fails with a clear message otherwise), so every tag page has content. Tags are lowercase; display labels come from a small map (`moto` → "Motorcycles"), and unknown tags are title-cased.

### Content sources and rules (decided 2026-11-30)

Sources: the LinkedIn export (`Downloads/Profile.pdf`) and Jon's résumé (Google Doc "Jonathan_Fish_Resume - 06172026").

- **Titles, dates, locations and degree follow LinkedIn** where the two disagree: BTV title "Client Services"; Somerpointe ends Oct 2022; Papa Johns ends May 2014, shown as two roles (Digital Marketing Analyst 2009–2013, Digital Marketing Manager 2013–2014); Erwin-Penland "Interactive Media Buyer", Jan 2006 – Aug 2009; LinkGraph.io located in Las Vegas; BA in Communications, University of Tennessee–Knoxville, 2001–2005.
- **Bullets come from the résumé** (it has them for every role from 2006 to 2024). Station Casinos uses the résumé bullets. Tombras (2005 intern) uses LinkedIn's description.
- **The 2024 role is shown as "Search Atlas (LinkGraph)"**, Director of Search, June 2024 – July 2026, Las Vegas. Its two headline bullets are **softened for public display**: the client is not named and no revenue percentage is given ("Won the largest new national account in company history and managed it from pilot to full national rollout"; "Led end-to-end business development, significantly growing agency recurring revenue in one year").
- **Experience claim is "20+ years"** everywhere.
- **The hero leads with his current role**, "Director of Marketing at National Technical Institute", plus the "Working to help grow businesses I believe in" line. The résumé's "VP of Marketing" target-title tagline is not used.
- **What I do** draws on the résumé's core competencies: Search & AI visibility (SEO, AEO, LLM visibility), Paid media, Analytics & martech. Under the cards is a single line of tools and platforms from the résumé.
- **Leadership & community** is a short list under Experience: Southern Nevada Climbers Coalition (President 2023–2024, Events Chair 2020–2023), The Coopers (Marketing/PR Chair 2013–2014), Advertising Club at UT (Co-President 2005). The Climbers Coalition role also links from the climbing tile.
- **The phone number and email from the résumé are never published.** Contact goes through the form only, plus LinkedIn.

### Content gaps (filled with Jon, not invented)

- **NTI (Director of Marketing, Aug 2026 – present)** uses bullets from Jon's own description (2026-11-30): first full-time, in-house marketing hire at the company; oversees paid media, public relations, social media and SEO partnerships; member of the executive team. No results or metrics are added beyond what Jon provides.
- Headshot and hobby photos come from Jon. Until then the hero shows initials in the ring and hobby tiles show a contour-pattern placeholder with the hobby name.

## Blog implementation

Posts are read at build time from `content/posts/` with `gray-matter` (front matter) and rendered with `unified`/`remark`/`rehype` (GitHub-flavored Markdown, heading anchors, syntax highlighting for any code). All rendering happens during `next build`, so the static export needs no server. Reading time is computed from word count. MDX is deliberately not used: plain Markdown is enough and keeps posts portable.

## Contact form

- **Provider: Web3Forms** (free tier: 250 submissions/month, hCaptcha included with no keys to manage). Formspree was the first choice, but its free-tier CAPTCHA and JavaScript-submission support could not be confirmed from current sources (checked 2026-11-30), so the spec's fallback applies.
- A form on `/contact/` (name, email, message) with the Web3Forms hCaptcha widget (`<div class="h-captcha" data-captcha="true">` plus `https://web3forms.com/client/script.js`). It submits as JSON with `fetch` to `https://api.web3forms.com/submit`.
- Jon's Gmail address is configured only in the Web3Forms account. **It never appears in the site's HTML, JavaScript or repo.** The public Web3Forms access key (designed to be public) is the only identifier in the code, in `src/content/site.ts`.
- Extra spam defense: Web3Forms' hidden `botcheck` honeypot field.
- Success goes to `/contact/thanks/`; failure shows an inline error with a retry.
- Setup step for Jon: at web3forms.com, create a free access key using his Gmail address, then turn on hCaptcha under the form's Block Spam setting (about 2 minutes).

## Look and feel (Topo Slate)

- Colors (tokens in `globals.css`): background `#1f2b33`, raised sections `#243540`, borders `#3d5260`, text `#e8edf0`, muted text `#9fb0ba`, accent `#f2a541`. Text and accent combinations meet WCAG AA contrast.
- Topographic texture: a lightweight CSS contour pattern (repeating radial gradient) at very low opacity, used in the hero, hobby placeholders and the 404 page.
- Type: one sans-serif family via `next/font` (self-hosted at build, no external requests), bold for headings.
- A single dark theme for now.
- Responsive down to phone width; the timeline and card grids stack to one column.

## SEO and sharing basics

Per-page titles and descriptions, Open Graph/Twitter tags with a default share image (generated at build as a real `og.png` by a static route, since an extensionless `opengraph-image` file would be served with the wrong content type on GitHub Pages), `sitemap.xml`, `robots.txt`, canonical URLs on `https://jonofish.com`, and `Person` JSON-LD on the home page (name, job title, LinkedIn `sameAs`). Blog posts get `BlogPosting` JSON-LD.

## Out of scope for the starter site

Analytics, comments, newsletter signup, a light/dark toggle, search, a CMS, and per-hobby galleries. Each can be added later without restructuring.

## Testing and verification

- `npm run build` and `npm run lint` pass locally and in CI before every deploy.
- A small unit-test suite (Vitest) for the post loader: front matter parsing, draft exclusion, sorting, tag grouping and reading time.
- After deploy: every route returns 200 on https://jonofish.com, the 404 page renders for unknown paths, and a test contact submission reaches Jon's Gmail address.
- A visual check of the home page at desktop and phone widths before calling it done.
