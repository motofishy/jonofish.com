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
