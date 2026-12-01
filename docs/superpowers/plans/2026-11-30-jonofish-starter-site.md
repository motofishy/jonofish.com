# jonofish.com Starter Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the placeholder Next.js app into Jon Fish's professional site: a home page (hero, experience, what I do, latest writing, outside work), a Markdown blog with tag pages, a CAPTCHA-protected contact form, and SEO basics, deployed to https://jonofish.com via GitHub Pages.

**Architecture:** Next.js 16 App Router with `output: "export"`, so every page is pre-rendered HTML at build time and no server is involved. Profile and experience content lives in typed TypeScript modules under `src/content/`. Blog posts are Markdown files in `content/posts/`, parsed at build time by small pure functions in `src/lib/` that are unit-tested with Vitest. The contact form is the only client component; it posts JSON to Web3Forms, which checks hCaptcha and emails Jon.

**Tech Stack:** Next.js 16.4.6, React 19.3, TypeScript 5, Tailwind CSS 4.3 (CSS-first `@theme` tokens), gray-matter, unified/remark/rehype, Vitest, Web3Forms + hCaptcha, GitHub Actions to GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-11-30-jonofish-site-design.md`. Read it before starting any task.

## Global Constraints

- Static export only: `output: "export"`. No Server Actions, cookies, rewrites, redirects, headers, proxy, ISR or `next/image` default loader. `images: { unoptimized: true }` stays.
- Every dynamic route exports `dynamicParams = false` and a `generateStaticParams` that returns **at least one** entry. An empty array fails the build (verified 2026-11-30).
- Metadata routes (`sitemap.ts`, `robots.ts`, `og.png/route.tsx`) export `dynamic = "force-static"`.
- `trailingSlash: true`. Internal links end in `/` (for example `/blog/`, `/contact/`).
- Site URL: `https://jonofish.com`.
- Colors (Topo Slate): bg `#1f2b33`, raised `#243540`, border `#3d5260`, text `#e8edf0`, muted `#9fb0ba`, accent `#f2a541`.
- Experience claim is "20+ years". The hero leads with "Director of Marketing at National Technical Institute".
- Titles, dates, locations and degree follow LinkedIn; bullets follow the résumé. The Search Atlas bullets are softened: no client name, no revenue percentage.
- **Never publish** Jon's Gmail address, Jon's phone number, or any other email or phone number. The privacy check in Task 7 enforces this on the build output.
- Do not invent facts, metrics or hobby details. Hobby blurbs stay empty unless the spec supplies them.
- Hobby order: tennis, motorcycles, hiking, climbing.
- Read `node_modules/next/dist/docs/` for any Next.js API you are unsure of (see `AGENTS.md`). This Next.js version differs from older training data: `params` is a `Promise`, and `LayoutProps`/`PageProps` are global types.
- Commit after every task. End each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Do not push until Task 7.

## File Map

| Path | Responsibility |
|---|---|
| `next.config.ts` | Static export settings |
| `vitest.config.ts` | Test runner config with the `@/` alias |
| `src/app/globals.css` | Tailwind import, Topo Slate tokens, `.topo` texture, `.prose-post` article styles |
| `src/app/layout.tsx` | Root HTML, fonts, default metadata, header and footer |
| `src/app/page.tsx` | Home page: composes the section components |
| `src/app/not-found.tsx` | Styled 404 |
| `src/app/blog/page.tsx` | All posts + tag chips |
| `src/app/blog/[slug]/page.tsx` | Single post |
| `src/app/blog/tag/[tag]/page.tsx` | Posts by tag |
| `src/app/contact/page.tsx` | Contact page shell |
| `src/app/contact/thanks/page.tsx` | Success page |
| `src/app/sitemap.ts`, `src/app/robots.ts` | SEO files |
| `src/app/og.png/route.tsx` | Build-time 1200×630 share image |
| `src/content/site.ts` | Site-wide constants (URL, name, LinkedIn, Web3Forms key) |
| `src/content/profile.ts` | Hero copy, summary, competencies, tools, hobbies |
| `src/content/experience.ts` | Employers/roles, leadership, education |
| `src/lib/dates.ts` | Month and range formatting |
| `src/lib/tags.ts` | Tag labels and slugs |
| `src/lib/posts.ts` | Read, validate, sort and group posts |
| `src/lib/markdown.ts` | Markdown → HTML |
| `src/components/*.tsx` | One component per UI piece (listed per task) |
| `content/posts/welcome.md` | Launch post (Jon approves the wording) |
| `scripts/check-out.mjs` | Post-build check: expected files exist, no private contact details leak |
| `.github/workflows/deploy.yml` | CI: lint, test, build, check, deploy |

---

### Task 1: Tooling, theme tokens and site shell

**Files:**
- Modify: `next.config.ts`, `package.json`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- Create: `vitest.config.ts`, `src/content/site.ts`, `src/lib/dates.ts`, `src/lib/dates.test.ts`, `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`
- Delete: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`

**Interfaces:**
- Produces: `site` object (`site.url`, `site.name`, `site.shortName`, `site.linkedin`, `site.web3formsKey`, `site.description`); `formatMonth(ym: string): string`; `formatRange(start: string, end: string | null): string`; the `SiteHeader` and `SiteFooter` components; Tailwind color utilities `bg-bg`, `bg-raised`, `border-line`, `text-ink`, `text-muted`, `text-accent`, `bg-accent`, and the `.topo` class.

- [ ] **Step 1: Install dependencies**

```bash
npm install gray-matter unified remark-parse remark-gfm remark-rehype rehype-slug rehype-autolink-headings rehype-highlight rehype-stringify
npm install -D vitest
```

Add to `package.json` `"scripts"`: `"test": "vitest run"`.

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  test: { include: ["src/**/*.test.ts"] },
});
```

- [ ] **Step 3: Write the failing test `src/lib/dates.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { formatMonth, formatRange } from "./dates";

describe("formatMonth", () => {
  it("formats YYYY-MM as short month and year", () => {
    expect(formatMonth("2026-08")).toBe("Aug 2026");
    expect(formatMonth("2005-12")).toBe("Dec 2005");
  });
  it("throws on malformed input", () => {
    expect(() => formatMonth("2026")).toThrow();
  });
});

describe("formatRange", () => {
  it("uses Present for an open role", () => {
    expect(formatRange("2026-08", null)).toBe("Aug 2026 – Present");
  });
  it("formats a closed range", () => {
    expect(formatRange("2024-06", "2026-07")).toBe("Jun 2024 – Jul 2026");
  });
});
```

- [ ] **Step 4: Run it to confirm it fails**

Run: `npm test`
Expected: FAIL, cannot resolve `./dates`.

- [ ] **Step 5: Implement `src/lib/dates.ts`**

```ts
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08" -> "Aug 2026" */
export function formatMonth(ym: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(ym);
  if (!m) throw new Error(`Expected YYYY-MM, got "${ym}"`);
  const month = Number(m[2]);
  if (month < 1 || month > 12) throw new Error(`Bad month in "${ym}"`);
  return `${MONTHS[month - 1]} ${m[1]}`;
}

/** ("2026-08", null) -> "Aug 2026 – Present" */
export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
```

- [ ] **Step 6: Run tests to confirm they pass**

Run: `npm test`
Expected: PASS (4 tests).

- [ ] **Step 7: Update `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (no server).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

- [ ] **Step 8: Create `src/content/site.ts`**

```ts
export const site = {
  url: "https://jonofish.com",
  name: "Jon Fish",
  shortName: "jonofish.com",
  description:
    "Jon Fish is a Las Vegas digital marketing leader with 20+ years on the agency and client side: search, paid media, analytics and martech.",
  linkedin: "https://www.linkedin.com/in/jonathanfish/",
  // Public Web3Forms access key (designed to be public). Jon creates it in Task 5.
  web3formsKey: "REPLACE_WITH_WEB3FORMS_ACCESS_KEY",
} as const;
```

- [ ] **Step 9: Replace `src/app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-bg: #1f2b33;
  --color-raised: #243540;
  --color-line: #3d5260;
  --color-ink: #e8edf0;
  --color-muted: #9fb0ba;
  --color-accent: #f2a541;
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}

html { scroll-behavior: smooth; scroll-padding-top: 4.5rem; }

body {
  background: var(--color-bg);
  color: var(--color-ink);
  font-family: var(--font-sans);
}

/* Topographic contour texture: concentric rings at very low opacity. */
.topo {
  background-image: repeating-radial-gradient(
    circle at 85% 35%,
    transparent 0 16px,
    rgb(255 255 255 / 0.045) 16px 17px
  );
}

/* Blog article typography. */
.prose-post { line-height: 1.75; font-size: 1.0625rem; }
.prose-post > * + * { margin-top: 1.1em; }
.prose-post h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2em; }
.prose-post h3 { font-size: 1.2rem; font-weight: 700; margin-top: 1.6em; }
.prose-post a { color: var(--color-accent); text-decoration: underline; text-underline-offset: 3px; }
.prose-post h2 a, .prose-post h3 a { color: inherit; text-decoration: none; }
.prose-post ul { list-style: disc; padding-left: 1.4em; }
.prose-post ol { list-style: decimal; padding-left: 1.4em; }
.prose-post blockquote { border-left: 3px solid var(--color-accent); padding-left: 1em; color: var(--color-muted); }
.prose-post code { font-family: var(--font-mono); font-size: 0.9em; background: var(--color-raised); padding: 0.1em 0.35em; border-radius: 4px; }
.prose-post pre { background: var(--color-raised); padding: 1em; border-radius: 8px; overflow-x: auto; }
.prose-post pre code { background: none; padding: 0; }
.prose-post img { border-radius: 8px; }
```

- [ ] **Step 10: Create `src/components/SiteHeader.tsx`**

The Contact link is a plain `<a>` on purpose: it forces a full page load so the hCaptcha script initializes on every visit (Task 5).

```tsx
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="text-base font-bold tracking-tight">
          jonofish<span className="text-accent">.</span>com
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          <Link href="/#experience" className="hover:text-ink">Experience</Link>
          <Link href="/blog/" className="hover:text-ink">Blog</Link>
          <Link href="/#outside-work" className="hidden hover:text-ink sm:inline">Outside work</Link>
          <a href="/contact/" className="rounded border border-accent px-3 py-1.5 text-accent hover:bg-accent hover:text-bg">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
```

- [ ] **Step 11: Create `src/components/SiteFooter.tsx`**

```tsx
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>
          Have a project or question?{" "}
          <a href="/contact/" className="text-accent hover:underline">Contact me →</a>
        </p>
        <p>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
          {" · "}© {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 12: Replace `src/app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Digital Marketing Leader`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.shortName,
    title: `${site.name} | Digital Marketing Leader`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
```

- [ ] **Step 13: Replace `src/app/page.tsx` with a temporary shell**

```tsx
export default function Home() {
  return <section className="topo mx-auto max-w-5xl px-4 py-24 sm:px-6"><h1 className="text-4xl font-bold">Jon Fish</h1></section>;
}
```

Delete the five unused SVGs in `public/`.

- [ ] **Step 14: Verify**

Run: `npm test && npm run lint && npm run build`
Expected: tests pass, lint clean, build succeeds, `out/index.html` exists. Run `npm run dev`, open http://localhost:3000, and confirm the dark slate page with header and footer renders.

- [ ] **Step 15: Commit**

```bash
git add -A
git commit -m "Site shell: Topo Slate tokens, header, footer, date utils

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Profile and experience content, plus home sections

**Files:**
- Create: `src/content/profile.ts`, `src/content/experience.ts`, `src/content/experience.test.ts`, `src/components/Hero.tsx`, `src/components/Experience.tsx`, `src/components/WhatIDo.tsx`, `src/components/OutsideWork.tsx`, `src/components/Section.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `formatRange` (Task 1), `site` (Task 1).
- Produces: `profile` (`eyebrow`, `headline`, `pitch`, `summary`, `initials`, `photo: string | null`, `competencies: {title: string; detail: string}[]`, `tools: string[]`, `hobbies: Hobby[]`); `type Hobby = { tag: string; label: string; blurb?: string; image: string | null; href?: string }`; `experience: Employer[]`; `type Employer = { company: string; location?: string; bullets?: string[]; roles: Role[] }`; `type Role = { title: string; start: string; end: string | null; location?: string; bullets?: string[] }`; `FEATURED_EMPLOYERS = 4`; `leadership: {org: string; role: string; years: string; href?: string}[]`; `education: {school: string; degree: string; years: string}`; the `Section` component (`{id?: string; title: string; raised?: boolean; children}`).

- [ ] **Step 1: Create `src/content/experience.ts`**

Titles, dates and locations follow LinkedIn; bullets follow the résumé (see the spec's "Content sources and rules").

```ts
export type Role = { title: string; start: string; end: string | null; location?: string; bullets?: string[] };
export type Employer = { company: string; location?: string; bullets?: string[]; roles: Role[] };

/** Employers shown before the "Show earlier roles" toggle. */
export const FEATURED_EMPLOYERS = 4;

export const experience: Employer[] = [
  {
    company: "National Technical Institute",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Marketing", start: "2026-08", end: null,
      bullets: [
        "First full-time, in-house marketing hire at the company",
        "Oversee paid media, public relations, social media and SEO partnerships",
        "Member of the executive team",
      ],
    }],
  },
  {
    company: "Search Atlas (LinkGraph)",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Search", start: "2024-06", end: "2026-07",
      bullets: [
        "Led end-to-end business development (discovery, proposals, strategy presentations and close), significantly growing agency recurring revenue in one year",
        "Won the largest new national account in company history and managed it from pilot to full national rollout",
        "Developed and executed AEO/LLM visibility strategies for clients across multiple industries, positioning the agency as a leader in next-generation search",
        "Leveraged AI-assisted (vibe coding) workflows to dramatically accelerate data analysis and reporting cycles",
        "Mentored and trained new team members on SEO strategy and agency processes; partnered with account management on upsell development and closing",
        "Collaborated on SaaS platform sales and leveraged Search Atlas to surface data-driven insights for prospective clients",
      ],
    }],
  },
  {
    company: "BTV Marketing Group",
    location: "Las Vegas, NV",
    roles: [{
      title: "Client Services", start: "2023-01", end: "2024-05",
      bullets: [
        "Owned client relationships and campaign oversight across SEO, paid media and web development service lines",
        "Built Looker Studio performance dashboards for SEO and PPC, improving client retention through transparent, actionable reporting",
        "Implemented GA4 and analytics infrastructure across the client portfolio; developed SOWs and MSAs, and supported founder-led business development",
      ],
    }],
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Campaign Manager", start: "2021-04", end: "2022-10",
      bullets: [
        "Managed Meta Ads, Salesforce Marketing Cloud and SEO vendor relationships to generate the largest new client lead pipeline in company history",
        "Led UX-driven site optimization experiments and website redesigns to improve conversion rates",
        "Built and maintained marketing performance dashboards in Datorama and Google Analytics",
      ],
    }],
  },
  {
    company: "LinkGraph",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Marketing Manager", start: "2020-03", end: "2021-04",
      bullets: [
        "Directed B2B SEO strategy, SaaS sales support and inbound lead generation through paid media for a high-growth digital agency",
        "Provided technical SEO consultation, led client acquisition calls and built link-building programs for client accounts",
        "Oversaw analytics implementation via Google Tag Manager and Google Analytics",
      ],
    }],
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Marketing Manager", start: "2016-09", end: "2020-03",
      bullets: [
        "Built an internal lead generation pipeline through Facebook campaigns and iterative digital experiments",
        "Managed SEO agency relationships and ran performance-based site testing to improve organic acquisition",
      ],
    }],
  },
  {
    company: "Ecommerce Innovations",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Marketing", start: "2015-09", end: "2016-09",
      bullets: [
        "Doubled sales within 3 months by deploying paid media and direct response strategies",
        "Oversaw the SEM/PLA agency and developed content calendars with brand teams",
      ],
    }],
  },
  {
    company: "Station Casinos",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Interactive Marketing", start: "2014-06", end: "2015-08",
      bullets: [
        "Led SEO, SEM and paid media strategy for hotel bookings across regional casino properties",
        "Managed social media and web design teams to ensure consistent brand execution at scale",
      ],
    }],
  },
  {
    company: "Papa Johns",
    location: "Louisville, KY",
    bullets: [
      "Directed national digital campaigns across the U.S. and Canada, managing a multi-million dollar budget and overseeing the digital elements of the NFL partnership",
      "Managed the paid search agency relationship and Google Business Profiles for North American franchise locations",
      "Implemented DoubleClick and improved GA tracking across ordering platforms; supported franchisee local marketing efforts",
    ],
    roles: [
      { title: "Digital Marketing Manager", start: "2013-06", end: "2014-05" },
      { title: "Digital Marketing Analyst", start: "2009-08", end: "2013-06" },
    ],
  },
  {
    company: "Erwin-Penland Advertising",
    location: "Greenville, SC",
    roles: [{
      title: "Interactive Media Buyer", start: "2006-01", end: "2009-08",
      bullets: [
        "Grew agency digital media billings from the ground up as an early SEM and display specialist",
        "Managed SEM and display buys for national and regional brands including Verizon Wireless, Firehouse Subs, BF Goodrich and Uniroyal Tires",
      ],
    }],
  },
  {
    company: "The Tombras Group",
    roles: [{
      title: "Intern", start: "2005-08", end: "2005-12",
      bullets: ["Agency internship that built a new-business pitch for a recently opened Knoxville restaurant"],
    }],
  },
];

export const leadership = [
  { org: "Southern Nevada Climbers Coalition", role: "President (2023–2024) · Events Chair (2020–2023)", years: "2020–2024" },
  { org: "The Coopers (Louisville soccer supporters group)", role: "Marketing/PR Chair", years: "2013–2014" },
  { org: "Advertising Club, University of Tennessee", role: "Co-President", years: "2005" },
];

export const education = {
  school: "University of Tennessee–Knoxville",
  degree: "BA, Communications",
  years: "2001–2005",
};
```

- [ ] **Step 2: Write `src/content/experience.test.ts`**

These tests protect the data rules: valid dates, newest first, one current role, and no private details.

```ts
import { describe, it, expect } from "vitest";
import { experience, FEATURED_EMPLOYERS } from "./experience";
import { formatMonth } from "@/lib/dates";

const allRoles = experience.flatMap((e) => e.roles);

describe("experience data", () => {
  it("has valid YYYY-MM dates and start <= end", () => {
    for (const r of allRoles) {
      expect(() => formatMonth(r.start)).not.toThrow();
      if (r.end) {
        expect(() => formatMonth(r.end!)).not.toThrow();
        expect(r.start <= r.end).toBe(true);
      }
    }
  });

  it("lists employers newest first by most recent role start", () => {
    const starts = experience.map((e) => e.roles[0].start);
    expect([...starts].sort().reverse()).toEqual(starts);
  });

  it("has exactly one current role, at NTI", () => {
    const current = experience.filter((e) => e.roles.some((r) => r.end === null));
    expect(current.map((e) => e.company)).toEqual(["National Technical Institute"]);
  });

  it("features four employers before the toggle", () => {
    expect(FEATURED_EMPLOYERS).toBe(4);
    expect(experience.length).toBeGreaterThan(FEATURED_EMPLOYERS);
  });

  it("states no percentage figures in Search Atlas (LinkGraph) bullets", () => {
    const sa = experience.filter((e) => e.company.includes("Search Atlas"));
    const bullets = sa.flatMap((e) => [...(e.bullets ?? []), ...e.roles.flatMap((r) => r.bullets ?? [])]);
    for (const b of bullets) expect(b).not.toContain("%");
  });
});
```

- [ ] **Step 3: Run tests**

Run: `npm test`
Expected: PASS. If "newest first" fails, fix the data order, not the test.

- [ ] **Step 4: Create `src/content/profile.ts`**

```ts
export type Hobby = { tag: string; label: string; blurb?: string; image: string | null; href?: string };

export const profile = {
  initials: "JF",
  photo: null as string | null, // set to "/images/jon.jpg" once Jon supplies a headshot
  eyebrow: "Digital marketing · 20+ years · Las Vegas",
  headline: "Director of Marketing at National Technical Institute",
  pitch:
    "Working to help grow businesses I believe in, with experience on both the agency side and the client side.",
  summary:
    "Analytics, SEM, SEO, ROI analysis, social media advertising and website optimization. Basically a jack of all trades in the digital space (except for graphic design).",
  competencies: [
    { title: "Search & AI visibility", detail: "SEO · AEO · LLM visibility · SEM" },
    { title: "Paid media", detail: "Strategy and management across search, social, display and video" },
    { title: "Analytics & martech", detail: "GA4 · Tag Manager · dashboards · ROI analysis" },
  ],
  tools: [
    "GA4", "Google Tag Manager", "Google Ads", "Meta Ads", "Looker Studio", "Search Atlas", "Ahrefs",
    "SEMrush", "BrightEdge", "Salesforce", "Salesforce Marketing Cloud", "HubSpot", "Datorama", "WordPress", "Shopify",
  ],
  // Priority order is fixed by Jon: tennis, motorcycles, hiking, climbing.
  hobbies: [
    { tag: "tennis", label: "Tennis", image: null },
    { tag: "moto", label: "Motorcycles", image: null },
    { tag: "hiking", label: "Hiking", image: null },
    { tag: "climbing", label: "Climbing", blurb: "Past president, Southern Nevada Climbers Coalition", image: null },
  ] as Hobby[],
};
```

- [ ] **Step 5: Create `src/components/Section.tsx`**

```tsx
export function Section({ id, title, raised, children }: { id?: string; title: string; raised?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={raised ? "bg-raised" : undefined}>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="mb-8 text-2xl font-bold">{title}</h2>
        {children}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Create `src/components/Hero.tsx`**

```tsx
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="topo">
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-8 px-4 py-16 sm:flex-row sm:items-center sm:px-6 sm:py-24">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{profile.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{site.name}</h1>
          <p className="mt-3 text-lg">{profile.headline}</p>
          <p className="mt-3 max-w-xl text-muted">{profile.pitch}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
            <a href="/contact/" className="rounded bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110">Get in touch</a>
            <a href="/blog/" className="text-muted hover:text-ink">Read the blog →</a>
          </div>
        </div>
        <div className="flex h-32 w-32 flex-none items-center justify-center overflow-hidden rounded-full border-[3px] border-accent bg-line text-3xl font-bold sm:h-40 sm:w-40">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt={site.name} className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden>{profile.initials}</span>
          )}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Create `src/components/Experience.tsx`**

Earlier roles use a native `<details>` element, so the toggle works without JavaScript.

```tsx
import { experience, FEATURED_EMPLOYERS, leadership, education, type Employer } from "@/content/experience";
import { formatRange } from "@/lib/dates";
import { Section } from "./Section";

function EmployerEntry({ e, current }: { e: Employer; current: boolean }) {
  return (
    <li className="relative pb-8 pl-6">
      <span className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ${current ? "bg-accent" : "bg-line"}`} aria-hidden />
      <h3 className="text-lg font-semibold">{e.company}</h3>
      {e.location && <p className="text-sm text-muted">{e.location}</p>}
      {e.roles.map((r) => (
        <div key={r.title + r.start} className="mt-2">
          <p className="flex flex-wrap justify-between gap-x-4">
            <span className="font-medium">{r.title}</span>
            <span className="text-sm text-muted">{formatRange(r.start, r.end)}</span>
          </p>
          {r.bullets && (
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-muted">
              {r.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
        </div>
      ))}
      {e.bullets && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
          {e.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
    </li>
  );
}

export function Experience() {
  const featured = experience.slice(0, FEATURED_EMPLOYERS);
  const earlier = experience.slice(FEATURED_EMPLOYERS);
  return (
    <Section id="experience" title="Experience" raised>
      <ol className="border-l-2 border-line">
        {featured.map((e, i) => <EmployerEntry key={e.company + i} e={e} current={i === 0} />)}
      </ol>
      <details className="group">
        <summary className="cursor-pointer list-none pl-6 text-sm font-medium text-accent">
          <span className="group-open:hidden">+ Show earlier roles ({earlier.map((e) => e.company).filter((c, i, a) => a.indexOf(c) === i).length} employers)</span>
          <span className="hidden group-open:inline">− Hide earlier roles</span>
        </summary>
        <ol className="mt-6 border-l-2 border-line">
          {earlier.map((e, i) => <EmployerEntry key={e.company + i} e={e} current={false} />)}
        </ol>
      </details>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 font-semibold">Leadership &amp; community</h3>
          <ul className="space-y-2 text-sm">
            {leadership.map((l) => (
              <li key={l.org}><span className="font-medium">{l.org}</span><br /><span className="text-muted">{l.role}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Education</h3>
          <p className="text-sm"><span className="font-medium">{education.school}</span><br /><span className="text-muted">{education.degree} · {education.years}</span></p>
        </div>
      </div>
    </Section>
  );
}
```

- [ ] **Step 8: Create `src/components/WhatIDo.tsx`**

```tsx
import { profile } from "@/content/profile";
import { Section } from "./Section";

export function WhatIDo() {
  return (
    <Section title="What I do">
      <p className="mb-8 max-w-3xl text-muted">{profile.summary}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {profile.competencies.map((c) => (
          <div key={c.title} className="rounded-lg bg-raised p-5">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted">{c.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted"><span className="text-ink">Tools:</span> {profile.tools.join(" · ")}</p>
    </Section>
  );
}
```

- [ ] **Step 9: Create `src/components/OutsideWork.tsx`**

Tiles link to a hobby's tag page only when posts with that tag exist. `tagsWithPosts` is passed in (wired in Task 4; Task 2 passes an empty set).

```tsx
import { profile } from "@/content/profile";

export function OutsideWork({ tagsWithPosts }: { tagsWithPosts: Set<string> }) {
  return (
    <section id="outside-work">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-xl font-bold">Outside work</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {profile.hobbies.map((h) => {
            const inner = (
              <>
                <div className="topo flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-raised p-3">
                  {h.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={h.image} alt={h.label} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-sm font-semibold text-muted">{h.label}</span>
                  )}
                </div>
                <p className="mt-2 font-medium">{h.label}</p>
                {h.blurb && <p className="text-xs text-muted">{h.blurb}</p>}
              </>
            );
            return (
              <li key={h.tag}>
                {tagsWithPosts.has(h.tag) ? <a href={`/blog/tag/${h.tag}/`} className="block hover:opacity-90">{inner}</a> : inner}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
```

- [ ] **Step 10: Replace `src/app/page.tsx`**

```tsx
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { WhatIDo } from "@/components/WhatIDo";
import { OutsideWork } from "@/components/OutsideWork";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <WhatIDo />
      <OutsideWork tagsWithPosts={new Set()} />
    </>
  );
}
```

- [ ] **Step 11: Verify**

Run: `npm test && npm run lint && npm run build`
Expected: all pass. In `npm run dev`, check the home page at 1280px and 390px wide: the timeline stacks cleanly, "Show earlier roles" expands, the header doesn't overflow, and the hobby order is Tennis, Motorcycles, Hiking, Climbing.

- [ ] **Step 12: Commit**

```bash
git add -A
git commit -m "Home page: hero, experience timeline, what I do, outside work

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Blog content pipeline (loader, tags, markdown, welcome post)

**Files:**
- Create: `src/lib/tags.ts`, `src/lib/tags.test.ts`, `src/lib/posts.ts`, `src/lib/posts.test.ts`, `src/lib/markdown.ts`, `src/lib/markdown.test.ts`, `content/posts/welcome.md`

**Interfaces:**
- Produces:
  - `tagLabel(tag: string): string`
  - `type Post = { slug: string; title: string; date: string /* YYYY-MM-DD */; summary: string; tags: string[]; draft: boolean; body: string; readingMinutes: number }`
  - `parsePost(raw: string, slug: string): Post` (throws on invalid front matter)
  - `readingMinutes(text: string): number`
  - `sortPosts(posts: Post[]): Post[]` (newest first; ties broken by slug)
  - `getAllPosts(dir?: string): Post[]` (published only, sorted; throws if zero)
  - `getPost(slug: string, dir?: string): Post` (throws if missing)
  - `getAllTags(posts: Post[]): string[]` (unique, sorted)
  - `postsByTag(posts: Post[], tag: string): Post[]`
  - `renderMarkdown(md: string): Promise<string>`

- [ ] **Step 1: Write the failing test `src/lib/tags.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { tagLabel } from "./tags";

describe("tagLabel", () => {
  it("maps known tags", () => {
    expect(tagLabel("moto")).toBe("Motorcycles");
    expect(tagLabel("seo")).toBe("SEO");
  });
  it("title-cases unknown tags, splitting on hyphens", () => {
    expect(tagLabel("paid-media")).toBe("Paid Media");
  });
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `npm test -- tags`
Expected: FAIL, cannot resolve `./tags`.

- [ ] **Step 3: Implement `src/lib/tags.ts`**

```ts
const LABELS: Record<string, string> = {
  marketing: "Marketing",
  seo: "SEO",
  aeo: "AEO",
  ppc: "PPC",
  analytics: "Analytics",
  tennis: "Tennis",
  moto: "Motorcycles",
  hiking: "Hiking",
  climbing: "Climbing",
  personal: "Personal",
};

export function tagLabel(tag: string): string {
  return LABELS[tag] ?? tag.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
```

- [ ] **Step 4: Run and confirm it passes**

Run: `npm test -- tags`
Expected: PASS.

- [ ] **Step 5: Write the failing test `src/lib/posts.test.ts`**

```ts
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parsePost, readingMinutes, sortPosts, getAllPosts, getPost, getAllTags, postsByTag, type Post } from "./posts";

const fm = (extra: string, body = "Hello world.") =>
  `---\ntitle: "T"\ndate: 2026-12-01\nsummary: "S"\ntags: [marketing]\n${extra}---\n${body}\n`;

describe("parsePost", () => {
  it("parses valid front matter", () => {
    const p = parsePost(fm(""), "t");
    expect(p).toMatchObject({ slug: "t", title: "T", date: "2026-12-01", summary: "S", tags: ["marketing"], draft: false });
    expect(p.body.trim()).toBe("Hello world.");
  });
  it("lowercases tags", () => {
    expect(parsePost(fm("").replace("[marketing]", "[Marketing, SEO]"), "t").tags).toEqual(["marketing", "seo"]);
  });
  it("reads draft: true", () => {
    expect(parsePost(fm("draft: true\n"), "t").draft).toBe(true);
  });
  it("rejects a post with no tags", () => {
    expect(() => parsePost(fm("").replace("tags: [marketing]\n", ""), "t")).toThrow(/tags/);
  });
  it("rejects a missing title", () => {
    expect(() => parsePost(fm("").replace('title: "T"\n', ""), "t")).toThrow(/title/);
  });
  it("rejects a bad date", () => {
    expect(() => parsePost(fm("").replace("2026-12-01", "Dec 1"), "t")).toThrow(/date/);
  });
});

describe("readingMinutes", () => {
  it("rounds up at 225 words per minute, minimum 1", () => {
    expect(readingMinutes("word")).toBe(1);
    expect(readingMinutes(Array(226).fill("w").join(" "))).toBe(2);
  });
});

describe("sorting and tags", () => {
  const mk = (slug: string, date: string, tags: string[]): Post =>
    ({ slug, title: slug, date, summary: "", tags, draft: false, body: "", readingMinutes: 1 });
  const posts = [mk("a", "2026-01-01", ["seo"]), mk("b", "2026-03-01", ["tennis", "seo"]), mk("c", "2026-03-01", ["moto"])];

  it("sorts newest first, ties by slug", () => {
    expect(sortPosts(posts).map((p) => p.slug)).toEqual(["b", "c", "a"]);
  });
  it("collects unique sorted tags", () => {
    expect(getAllTags(posts)).toEqual(["moto", "seo", "tennis"]);
  });
  it("filters by tag", () => {
    expect(postsByTag(posts, "seo").map((p) => p.slug)).toEqual(["b", "a"]);
  });
});

describe("getAllPosts / getPost (filesystem)", () => {
  let dir: string;
  beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
    fs.writeFileSync(path.join(dir, "one.md"), fm("").replace("2026-12-01", "2026-11-01"));
    fs.writeFileSync(path.join(dir, "two.md"), fm(""));
    fs.writeFileSync(path.join(dir, "hidden.md"), fm("draft: true\n"));
    fs.writeFileSync(path.join(dir, "notes.txt"), "ignore me");
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  it("returns published .md posts newest first", () => {
    expect(getAllPosts(dir).map((p) => p.slug)).toEqual(["two", "one"]);
  });
  it("gets one post by slug", () => {
    expect(getPost("one", dir).date).toBe("2026-11-01");
  });
  it("throws when no published posts exist", () => {
    const empty = fs.mkdtempSync(path.join(os.tmpdir(), "empty-"));
    expect(() => getAllPosts(empty)).toThrow(/at least one/);
    fs.rmSync(empty, { recursive: true, force: true });
  });
});
```

- [ ] **Step 6: Run and confirm it fails**

Run: `npm test -- posts`
Expected: FAIL, cannot resolve `./posts`.

- [ ] **Step 7: Implement `src/lib/posts.ts`**

gray-matter turns an unquoted `2026-12-01` into a `Date`; normalize it back to `YYYY-MM-DD` in UTC.

```ts
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags: string[];
  draft: boolean;
  body: string;
  readingMinutes: number;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 225));
}

function normalizeDate(v: unknown, slug: string): string {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`Post "${slug}": date must be YYYY-MM-DD, got "${s}"`);
  return s;
}

export function parsePost(raw: string, slug: string): Post {
  const { data, content } = matter(raw);
  if (typeof data.title !== "string" || !data.title.trim()) throw new Error(`Post "${slug}": missing title`);
  if (typeof data.summary !== "string" || !data.summary.trim()) throw new Error(`Post "${slug}": missing summary`);
  if (!Array.isArray(data.tags) || data.tags.length === 0) throw new Error(`Post "${slug}": needs at least one tag in tags: [...]`);
  return {
    slug,
    title: data.title.trim(),
    date: normalizeDate(data.date, slug),
    summary: data.summary.trim(),
    tags: data.tags.map((t: unknown) => String(t).trim().toLowerCase()),
    draft: data.draft === true,
    body: content,
    readingMinutes: readingMinutes(content),
  };
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

export function getAllPosts(dir: string = POSTS_DIR): Post[] {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
  const posts = files
    .map((f) => parsePost(fs.readFileSync(path.join(dir, f), "utf8"), f.replace(/\.md$/, "")))
    .filter((p) => !p.draft);
  if (posts.length === 0) {
    throw new Error("The blog needs at least one published post in content/posts/ (static export cannot build empty routes).");
  }
  return sortPosts(posts);
}

export function getPost(slug: string, dir: string = POSTS_DIR): Post {
  const post = getAllPosts(dir).find((p) => p.slug === slug);
  if (!post) throw new Error(`No published post with slug "${slug}"`);
  return post;
}

export function getAllTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.tags))].sort();
}

export function postsByTag(posts: Post[], tag: string): Post[] {
  return posts.filter((p) => p.tags.includes(tag));
}
```

- [ ] **Step 8: Run and confirm it passes**

Run: `npm test -- posts`
Expected: PASS.

- [ ] **Step 9: Write the failing test `src/lib/markdown.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { renderMarkdown } from "./markdown";

describe("renderMarkdown", () => {
  it("renders headings with ids and anchor links", async () => {
    const html = await renderMarkdown("## Why it matters");
    expect(html).toContain('id="why-it-matters"');
    expect(html).toContain('href="#why-it-matters"');
  });
  it("supports GFM tables", async () => {
    expect(await renderMarkdown("| a | b |\n|---|---|\n| 1 | 2 |")).toContain("<table>");
  });
  it("does not pass raw HTML through", async () => {
    expect(await renderMarkdown("<script>alert(1)</script>")).not.toContain("<script>");
  });
});
```

- [ ] **Step 10: Run and confirm it fails**

Run: `npm test -- markdown`
Expected: FAIL, cannot resolve `./markdown`.

- [ ] **Step 11: Implement `src/lib/markdown.ts`**

`remark-rehype` drops raw HTML by default (no `allowDangerousHtml`), which is what the third test checks.

```ts
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

export async function renderMarkdown(md: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(md);
  return String(file);
}
```

- [ ] **Step 12: Run all tests**

Run: `npm test`
Expected: PASS.

- [ ] **Step 13: Create `content/posts/welcome.md`**

**This draft needs Jon's approval before Task 7 deploys it.** It uses only facts Jon has given.

```markdown
---
title: "Welcome to jonofish.com"
date: 2026-12-01
summary: "What this site is for: notes on marketing, plus the occasional post from the court, the road or the trail."
tags: [personal]
---

I've spent more than 20 years in digital marketing, on both the agency side and the client side. Working both sides gave me a better perspective on the work, and I want a place to share what I've learned along the way.

That's what this blog is for. Most posts will be about marketing: search, paid media, analytics, and how all of it is changing as AI reshapes the way people find things. Some will be about what I do outside work: tennis, motorcycles, hiking and climbing.

If something here is useful, or you think I've got it wrong, I'd like to hear about it. You can reach me through the [contact page](/contact/).
```

- [ ] **Step 14: Commit**

```bash
git add -A
git commit -m "Blog pipeline: post loader, tags, markdown renderer, welcome draft

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Blog pages and Latest writing on home

**Files:**
- Create: `src/components/PostCard.tsx`, `src/components/TagChips.tsx`, `src/components/LatestWriting.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/blog/tag/[tag]/page.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `getAllPosts`, `getPost`, `getAllTags`, `postsByTag`, `renderMarkdown`, `tagLabel`, `type Post` (Task 3); `Section` (Task 2); `site` (Task 1).
- Produces: `PostCard({ post })`, `TagChips({ tags, active? })`, `LatestWriting({ posts })`; `formatPostDate(date: string): string` exported from `PostCard.tsx`.

- [ ] **Step 1: Create `src/components/PostCard.tsx`**

```tsx
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { tagLabel } from "@/lib/tags";

export function formatPostDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="relative flex flex-col rounded-lg border border-line p-5 transition-colors hover:border-accent">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">{post.tags.map(tagLabel).join(" · ")}</p>
      <h3 className="mt-1.5 font-semibold">
        <Link href={`/blog/${post.slug}/`} className="after:absolute after:inset-0">{post.title}</Link>
      </h3>
      <p className="mt-1.5 flex-1 text-sm text-muted">{post.summary}</p>
      <p className="mt-3 text-xs text-muted">{formatPostDate(post.date)} · {post.readingMinutes} min read</p>
    </article>
  );
}
```

The `relative` article plus the link's `after:absolute after:inset-0` makes the whole card clickable (stretched link).

- [ ] **Step 2: Create `src/components/TagChips.tsx`**

```tsx
import Link from "next/link";
import { tagLabel } from "@/lib/tags";

export function TagChips({ tags, active }: { tags: string[]; active?: string }) {
  const chip = "rounded-full border px-3 py-1 text-sm";
  return (
    <nav aria-label="Filter by tag" className="flex flex-wrap gap-2">
      <Link href="/blog/" className={`${chip} ${!active ? "border-accent text-accent" : "border-line text-muted hover:text-ink"}`}>All</Link>
      {tags.map((t) => (
        <Link key={t} href={`/blog/tag/${t}/`} className={`${chip} ${active === t ? "border-accent text-accent" : "border-line text-muted hover:text-ink"}`}>
          {tagLabel(t)}
        </Link>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Create `src/components/LatestWriting.tsx`**

```tsx
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { PostCard } from "./PostCard";
import { Section } from "./Section";

export function LatestWriting({ posts }: { posts: Post[] }) {
  return (
    <Section title="Latest writing" raised>
      <div className="grid gap-4 sm:grid-cols-3">
        {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
      <p className="mt-6 text-sm"><Link href="/blog/" className="text-accent hover:underline">All posts →</Link></p>
    </Section>
  );
}
```

- [ ] **Step 4: Update `src/app/page.tsx`**

```tsx
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { WhatIDo } from "@/components/WhatIDo";
import { LatestWriting } from "@/components/LatestWriting";
import { OutsideWork } from "@/components/OutsideWork";
import { getAllPosts, getAllTags } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();
  return (
    <>
      <Hero />
      <Experience />
      <WhatIDo />
      <LatestWriting posts={posts} />
      <OutsideWork tagsWithPosts={new Set(getAllTags(posts))} />
    </>
  );
}
```

- [ ] **Step 5: Create `src/app/blog/page.tsx`**

```tsx
import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { TagChips } from "@/components/TagChips";

export const metadata: Metadata = {
  title: "Blog",
  description: "Jon Fish on digital marketing, search, paid media and analytics, plus the occasional post about tennis, motorcycles, hiking and climbing.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      <p className="mt-2 text-muted">Notes on marketing, and on what I do outside it.</p>
      <div className="mt-8"><TagChips tags={getAllTags(posts)} /></div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Create `src/app/blog/[slug]/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getPost } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { tagLabel } from "@/lib/tags";
import { formatPostDate } from "@/components/PostCard";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, url: `${site.url}/blog/${post.slug}/` },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  const html = await renderMarkdown(post.body);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
  };
  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm"><Link href="/blog/" className="text-muted hover:text-ink">← All posts</Link></p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-muted">
        {formatPostDate(post.date)} · {post.readingMinutes} min read ·{" "}
        {post.tags.map((t, i) => (
          <span key={t}>{i > 0 && ", "}<Link href={`/blog/tag/${t}/`} className="text-accent hover:underline">{tagLabel(t)}</Link></span>
        ))}
      </p>
      <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
```

`dangerouslySetInnerHTML` is safe here: the HTML comes from Jon's own repo files at build time, and the renderer strips raw HTML (Task 3, Step 9 test).

- [ ] **Step 7: Create `src/app/blog/tag/[tag]/page.tsx`**

```tsx
import type { Metadata } from "next";
import { getAllPosts, getAllTags, postsByTag } from "@/lib/posts";
import { tagLabel } from "@/lib/tags";
import { PostCard } from "@/components/PostCard";
import { TagChips } from "@/components/TagChips";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags(getAllPosts()).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/blog/tag/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `${tagLabel(tag)} posts`,
    description: `Posts by Jon Fish tagged ${tagLabel(tag)}.`,
    alternates: { canonical: `/blog/tag/${tag}/` },
  };
}

export default async function TagPage({ params }: PageProps<"/blog/tag/[tag]">) {
  const { tag } = await params;
  const all = getAllPosts();
  const posts = postsByTag(all, tag);
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">{tagLabel(tag)}</h1>
      <div className="mt-8"><TagChips tags={getAllTags(all)} active={tag} /></div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}
```

- [ ] **Step 8: Verify**

Run: `npm test && npm run lint && npm run build`
Expected: all pass. `out/blog/index.html`, `out/blog/welcome/index.html` and `out/blog/tag/personal/index.html` exist. In `npm run dev`, the home page shows "Latest writing" with the welcome post, the whole card is clickable, the post page renders, and tag chips filter.

If TypeScript rejects `PageProps<"/blog/[slug]">`, run `npx next typegen` once and rebuild; these route types are generated.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "Blog index, post and tag pages; latest writing on home

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Contact page with Web3Forms + hCaptcha

**Files:**
- Create: `src/components/ContactForm.tsx`, `src/app/contact/page.tsx`, `src/app/contact/thanks/page.tsx`
- Modify: `src/content/site.ts` (access key, once Jon provides it)

**Interfaces:**
- Consumes: `site.web3formsKey` (Task 1).
- Produces: `ContactForm` client component (no props).

**Jon's setup step (do this with Jon before Step 5):** at https://web3forms.com, enter Jon's Gmail address to create a free access key; it arrives by email. Then, in the Web3Forms dashboard (https://app.web3forms.com), open the form's settings and choose **hCaptcha** under Block Spam. Put the key in `site.web3formsKey`. The key is designed to be public; the Gmail address stays in the Web3Forms account only.

- [ ] **Step 1: Create `src/components/ContactForm.tsx`**

```tsx
"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "error";

export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data["h-captcha-response"]) {
      setStatus("error");
      setError("Please complete the CAPTCHA.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success !== false) {
        router.push("/contact/thanks/");
        return;
      }
      throw new Error(json.message || `Request failed (${res.status})`);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = "mt-1 w-full rounded-md border border-line bg-raised px-3 py-2 text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Script src="https://web3forms.com/client/script.js" strategy="afterInteractive" />
      <input type="hidden" name="access_key" value={site.web3formsKey} />
      <input type="hidden" name="subject" value="New message from jonofish.com" />
      <input type="hidden" name="from_name" value="jonofish.com contact form" />
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      <label className="block text-sm">Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm">Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="block text-sm">Message
        <textarea name="message" required rows={6} maxLength={5000} className={field} />
      </label>

      <div className="h-captcha" data-captcha="true" data-theme="dark" />

      {status === "error" && (
        <p role="alert" className="text-sm text-red-300">Your message didn&apos;t send: {error} Please try again.</p>
      )}

      <button type="submit" disabled={status === "sending"} className="rounded bg-accent px-5 py-2.5 font-semibold text-bg hover:brightness-110 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
```

- [ ] **Step 2: Create `src/app/contact/page.tsx`**

```tsx
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Jon Fish.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Get in touch</h1>
      <p className="mt-3 text-muted">
        Questions, projects or just want to talk marketing? Send a note and I&apos;ll get back to you. You can also find me on{" "}
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">LinkedIn</a>.
      </p>
      <div className="mt-8"><ContactForm /></div>
    </div>
  );
}
```

- [ ] **Step 3: Create `src/app/contact/thanks/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Message sent", robots: { index: false } };

export default function Thanks() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Thanks, your message is on its way.</h1>
      <p className="mt-3 text-muted">I&apos;ll get back to you soon.</p>
      <p className="mt-8 text-sm"><Link href="/" className="text-accent hover:underline">← Back home</Link> · <Link href="/blog/" className="text-accent hover:underline">Read the blog</Link></p>
    </div>
  );
}
```

- [ ] **Step 4: Verify the build and UI**

Run: `npm run lint && npm run build`
Expected: passes; `out/contact/index.html` and `out/contact/thanks/index.html` exist. In `npm run dev`, the hCaptcha widget renders on /contact/, submitting without solving it shows "Please complete the CAPTCHA.", and the layout works at 390px.

- [ ] **Step 5: Live test with the real key (after Jon's setup step)**

Set `site.web3formsKey`, run `npm run dev`, submit a test message ("Test from jonofish.com build"), confirm the redirect to /contact/thanks/ and ask Jon to confirm the email arrived in Jon's Gmail address. If Web3Forms rejects the JSON body, switch the request to `body: new FormData(form)` with no `Content-Type` header, and retest.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "Contact page with Web3Forms and hCaptcha

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: SEO files, share image, structured data and 404

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/og.png/route.tsx`, `src/app/not-found.tsx`
- Modify: `src/app/page.tsx` (Person JSON-LD)

**Interfaces:**
- Consumes: `site`, `profile`, `getAllPosts`, `getAllTags` (Tasks 1–3).

- [ ] **Step 1: Create `src/app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: `${site.url}/`, lastModified: posts[0].date },
    { url: `${site.url}/blog/`, lastModified: posts[0].date },
    { url: `${site.url}/contact/` },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
    ...getAllTags(posts).map((t) => ({ url: `${site.url}/blog/tag/${t}/` })),
  ];
}
```

- [ ] **Step 2: Create `src/app/robots.ts`**

```ts
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/contact/thanks/" }, sitemap: `${site.url}/sitemap.xml` };
}
```

- [ ] **Step 3: Create `src/app/og.png/route.tsx`**

A route handler (not `opengraph-image.tsx`) so the export writes a file named `og.png`, which GitHub Pages serves as `image/png` (verified 2026-11-30).

```tsx
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#1f2b33", color: "#e8edf0" }}>
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#f2a541", textTransform: "uppercase" }}>{profile.eyebrow}</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#9fb0ba", marginTop: 12 }}>{profile.headline}</div>
        <div style={{ fontSize: 30, color: "#e8edf0", marginTop: 48 }}>jonofish<span style={{ color: "#f2a541" }}>.</span>com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
```

- [ ] **Step 4: Create `src/app/not-found.tsx`**

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="topo mx-auto max-w-5xl px-4 py-28 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">404 · Off trail</p>
      <h1 className="mt-3 text-4xl font-bold">This page doesn&apos;t exist.</h1>
      <p className="mt-6 text-sm"><Link href="/" className="text-accent hover:underline">Go home</Link> · <Link href="/blog/" className="text-accent hover:underline">Read the blog</Link></p>
    </div>
  );
}
```

- [ ] **Step 5: Add Person JSON-LD to `src/app/page.tsx`**

Add these imports and the home page's canonical URL, and render the script as the first child inside the fragment:

```tsx
import type { Metadata } from "next";
import { site } from "@/content/site";
import { profile } from "@/content/profile";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Director of Marketing",
  worksFor: { "@type": "Organization", name: "National Technical Institute" },
  address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Tennessee, Knoxville" },
  knowsAbout: profile.competencies.map((c) => c.title),
  sameAs: [site.linkedin],
};

// inside Home's returned fragment, first:
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
```

- [ ] **Step 6: Verify**

Run: `npm test && npm run lint && npm run build`
Expected: passes. Check:
- `out/sitemap.xml` lists `/`, `/blog/`, `/contact/`, `/blog/welcome/` and `/blog/tag/personal/`, all under `https://jonofish.com`.
- `out/robots.txt` points to the sitemap.
- `file out/og.png` reports `PNG image data, 1200 x 630`.
- `out/404.html` exists.
- `grep -o 'og:image" content="[^"]*' out/index.html` prints `https://jonofish.com/og.png`.
- `out/index.html` contains `"@type":"Person"`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "SEO: sitemap, robots, share image, JSON-LD, 404 page

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Privacy check, CI gates, deploy and live verification

**Files:**
- Create: `scripts/check-out.mjs`
- Modify: `package.json`, `.github/workflows/deploy.yml`

- [ ] **Step 1: Create `scripts/check-out.mjs`**

```js
// Post-build gate: expected pages exist and no private contact details leak into the site.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
const required = ["index.html", "404.html", "blog/index.html", "contact/index.html", "contact/thanks/index.html", "sitemap.xml", "robots.txt", "og.png"];
const generic = [/[A-Z0-9._%+-]+@gmail\.com/i, /\(\d{3}\)\s?\d{3}[-.\s]\d{4}|\b\d{3}[-.]\d{3}[-.]\d{4}\b/, /REPLACE_WITH_WEB3FORMS_ACCESS_KEY/]; // exact private strings come from the PRIVATE_PATTERNS env var or the git-ignored .private-patterns file

let failed = false;
for (const f of required) {
  if (!fs.existsSync(path.join(OUT, f))) { console.error(`Missing: out/${f}`); failed = true; }
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(html|js|txt|xml|json|css)$/.test(e.name)) yield p;
  }
}
for (const file of walk(OUT)) {
  const text = fs.readFileSync(file, "utf8");
  for (const re of generic) {
    if (re.test(text)) { console.error(`Forbidden content ${re} in ${file}`); failed = true; }
  }
}

if (failed) process.exit(1);
console.log("check-out: OK");
```

Add to `package.json` scripts: `"check": "node scripts/check-out.mjs"`.

- [ ] **Step 2: Run the check and prove it can fail**

Run: `npm run build && npm run check`
Expected: `check-out: OK` once the real Web3Forms key is in place. With the placeholder key still set, it must fail on `REPLACE_WITH_WEB3FORMS_ACCESS_KEY`. That's intended: it blocks deploying a broken form.

Then temporarily add Jon's Gmail address to the footer, rebuild, confirm `npm run check` fails, and revert that change.

- [ ] **Step 3: Update `.github/workflows/deploy.yml` build steps**

Replace the `npm ci` / `npm run build` steps in the `build` job with:

```yaml
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - run: npm run check
```

- [ ] **Step 4: Pre-deploy gate (requires Jon)**

Do not push until all three are true:
1. Jon has approved the wording of `content/posts/welcome.md`.
2. The real Web3Forms key is in `src/content/site.ts`, and Task 5 Step 5's live test email has arrived.
3. `npm run lint && npm test && npm run build && npm run check` passes locally.

- [ ] **Step 5: Commit and push**

```bash
git add -A
git commit -m "CI gates: lint, tests, privacy check before deploy

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push origin main
```

Then watch the run: `gh run watch $(gh run list --limit 1 --json databaseId --jq '.[0].databaseId') --exit-status`
Expected: build and deploy jobs both succeed.

- [ ] **Step 6: Live verification**

```bash
for p in / /blog/ /blog/welcome/ /blog/tag/personal/ /contact/ /contact/thanks/ /sitemap.xml /robots.txt /og.png; do
  printf "%-24s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' https://jonofish.com$p)"
done
curl -s -o /dev/null -w "missing page: %{http_code}\n" https://jonofish.com/does-not-exist/
```

Expected: every listed path returns `200`, `/og.png` is served as `image/png`, and the missing page returns `404`. Submit one real message through https://jonofish.com/contact/ and confirm it reaches Jon. Check the home page in a browser at desktop and phone widths.
