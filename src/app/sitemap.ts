import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: `${site.url}/`, lastModified: posts[0].date },
    { url: `${site.url}/experience/` },
    { url: `${site.url}/blog/`, lastModified: posts[0].date },
    { url: `${site.url}/contact/` },
    { url: `${site.url}/privacy/` },
    { url: `${site.url}/terms/` },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
    ...getAllTags(posts).map((t) => ({ url: `${site.url}/blog/tag/${t}/` })),
  ];
}
