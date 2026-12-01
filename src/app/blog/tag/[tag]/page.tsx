import type { Metadata } from "next";
import { ogBase, socialTitle } from "@/content/site";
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
  const title = `${tagLabel(tag)} posts`;
  const description = `Posts by Jon Fish tagged ${tagLabel(tag)}.`;
  return {
    title,
    description,
    alternates: { canonical: `/blog/tag/${tag}/` },
    openGraph: { type: "website", ...ogBase, title: socialTitle(title), description, url: `/blog/tag/${tag}/` },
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
