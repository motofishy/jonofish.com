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
  return sortPosts(posts.filter((p) => p.tags.includes(tag)));
}
