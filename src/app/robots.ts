import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { SITEMAP_EXCLUDE } from "@/lib/routes";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: [...SITEMAP_EXCLUDE] }, sitemap: `${site.url}/sitemap.xml` };
}
