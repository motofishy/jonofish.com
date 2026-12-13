import fs from "node:fs";
import path from "node:path";

// Pages that exist but shouldn't be in the sitemap (keep in step with robots.ts).
export const SITEMAP_EXCLUDE = ["/contact/thanks/"];

const PAGE_FILE = /^page\.(tsx|ts|jsx|js|mdx)$/;

/**
 * Every static page route under an App Router directory, with trailing slashes ("/", "/about/").
 * Dynamic segments ([slug]) are skipped because their URLs come from content (see posts.ts).
 * Route groups "(name)" are dropped from the URL; private "_x" and parallel "@x" folders are ignored.
 */
export function listStaticRoutes(appDir: string, exclude: readonly string[] = SITEMAP_EXCLUDE): string[] {
  const routes: string[] = [];
  const walk = (dir: string, segments: string[]) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    if (entries.some((e) => e.isFile() && PAGE_FILE.test(e.name))) {
      routes.push(segments.length ? `/${segments.join("/")}/` : "/");
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      const name = e.name;
      if (name.startsWith("_") || name.startsWith("@") || name.startsWith("[")) continue;
      const isGroup = name.startsWith("(") && name.endsWith(")");
      walk(path.join(dir, name), isGroup ? segments : [...segments, name]);
    }
  };
  walk(appDir, []);
  return [...new Set(routes)].filter((r) => !exclude.includes(r)).sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));
}
