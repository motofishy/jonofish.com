import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getPost } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { tagLabel } from "@/lib/tags";
import { formatPostDate } from "@/components/PostCard";
import { site, ogBase, socialTitle } from "@/content/site";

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
    openGraph: { type: "article", ...ogBase, title: socialTitle(post.title), description: post.summary, publishedTime: post.date, url: `/blog/${post.slug}/` },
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
