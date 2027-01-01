import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getPost, relatedPosts } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { tagLabel } from "@/lib/tags";
import { formatPostDate } from "@/components/PostCard";
import { site, ogBase } from "@/content/site";
import { personRef, WEBSITE_ID } from "@/lib/schema";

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
    openGraph: { type: "article", ...ogBase, title: post.title, description: post.summary, publishedTime: post.date, url: `/blog/${post.slug}/` },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  const html = await renderMarkdown(post.body);
  const related = relatedPosts(post, getAllPosts());
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.date,
    image: `${site.url}/og.png`,
    keywords: post.tags.map(tagLabel).join(", "),
    inLanguage: "en-US",
    author: { ...personRef, sameAs: [site.linkedin, site.youtube, site.github] },
    publisher: personRef,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
  };
  const faqLd = post.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
      }
    : null;
  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <p className="text-sm"><Link href="/blog/" className="text-muted hover:text-ink">← All posts</Link></p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-muted">
        {formatPostDate(post.date)} · {post.readingMinutes} min read ·{" "}
        {post.tags.map((t, i) => (
          <span key={t}>{i > 0 && ", "}<Link href={`/blog/tag/${t}/`} className="text-accent hover:underline">{tagLabel(t)}</Link></span>
        ))}
      </p>
      <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      {related.length > 0 && (
        <nav aria-labelledby="h-related" className="mt-16 border-t border-line pt-8">
          <h2 id="h-related" className="text-xl font-bold">Related posts</h2>
          <ul className="mt-4 space-y-4">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}/`} className="font-semibold text-accent hover:underline">{r.title}</Link>
                <p className="mt-1 text-sm text-muted">{r.summary}</p>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
