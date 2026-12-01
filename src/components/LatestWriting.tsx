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
