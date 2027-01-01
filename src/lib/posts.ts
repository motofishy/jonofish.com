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
  faqs: Faq[];
};

export type Faq = { question: string; answer: string };

/** H2 that starts a post's FAQ section. Each "### Question?" under it is one FAQ entry (see docs/content/seo.md). */
export const FAQ_HEADING = /^(frequently asked questions|faqs?|common questions)\b/i;

const plainText = (md: string) =>
  md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Questions and answers from the post's FAQ section, as plain text for FAQPage JSON-LD. */
export function extractFaqs(body: string): Faq[] {
  const faqs: Faq[] = [];
  let inFaq = false;
  let cur: { question: string; lines: string[] } | null = null;
  const flush = () => {
    if (cur && cur.lines.join(" ").trim()) faqs.push({ question: plainText(cur.question), answer: plainText(cur.lines.join("\n")) });
    cur = null;
  };
  for (const line of body.split(/\r?\n/)) {
    const h = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h && h[1].length <= 2) {
      flush();
      inFaq = h[1].length === 2 && FAQ_HEADING.test(h[2]);
      continue;
    }
    if (!inFaq) continue;
    if (h && h[1].length === 3) {
      flush();
      cur = { question: h[2], lines: [] };
      continue;
    }
    if (cur) cur.lines.push(line);
  }
  flush();
  return faqs;
}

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
    faqs: extractFaqs(content),
  };
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

/** Today's date in Las Vegas as YYYY-MM-DD. */
export function todayInLasVegas(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/**
 * Published posts, newest first. A post dated after `today` is scheduled: it stays hidden until a build
 * runs on or after its date (the deploy workflow rebuilds every morning).
 */
export function getAllPosts(dir: string = POSTS_DIR, today: string = todayInLasVegas()): Post[] {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
  const posts = files
    .map((f) => parsePost(fs.readFileSync(path.join(dir, f), "utf8"), f.replace(/\.md$/, "")))
    .filter((p) => !p.draft && p.date <= today);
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
  return sortPosts(posts.filter((p) => p.tags.includes(tag)));
}

/**
 * Up to `n` other published posts that share the most tags with `post`, newest first on ties.
 * Only posts passed in `all` are used, so pass getAllPosts() to keep scheduled posts out until they're live.
 */
export function relatedPosts(post: Post, all: Post[], n = 3): Post[] {
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, shared: p.tags.filter((t) => post.tags.includes(t)).length }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || b.p.date.localeCompare(a.p.date))
    .slice(0, n)
    .map((x) => x.p);
}
