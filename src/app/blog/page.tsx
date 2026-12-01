import type { Metadata } from "next";
import { ogBase } from "@/content/site";

const TITLE = "Digital Marketing Blog: SEO, Paid Media and Analytics";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { TagChips } from "@/components/TagChips";

export const metadata: Metadata = {
  title: TITLE,
  description: "Jon Fish on digital marketing, search, paid media and analytics, plus the occasional post about tennis, motorcycles, hiking and climbing.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    ...ogBase,
    url: "/blog/",
    title: TITLE,
    description: "Jon Fish on digital marketing, search, paid media and analytics, plus the occasional post about tennis, motorcycles, hiking and climbing.",
  },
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
