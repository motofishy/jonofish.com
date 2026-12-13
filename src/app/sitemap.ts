import path from "node:path";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { listStaticRoutes } from "@/lib/routes";

export const dynamic = "force-static";

// Built at deploy time: every page under src/app is included automatically, plus each blog post and tag.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.date;
  const pages = listStaticRoutes(path.join(process.cwd(), "src", "app")).map((route) => ({
    url: `${site.url}${route}`,
    ...(latest && (route === "/" || route === "/blog/") ? { lastModified: latest } : {}),
  }));
  return [
    ...pages,
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
    ...getAllTags(posts).map((t) => ({ url: `${site.url}/blog/tag/${t}/` })),
  ];
}
