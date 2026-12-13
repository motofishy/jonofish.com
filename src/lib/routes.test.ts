import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { listStaticRoutes } from "./routes";

function makeApp(files: string[]): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "routes-"));
  for (const f of files) {
    fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
    fs.writeFileSync(path.join(root, f), "");
  }
  return root;
}

describe("listStaticRoutes", () => {
  it("finds pages, drops route groups, skips dynamic/private/parallel folders and exclusions", () => {
    const app = makeApp([
      "page.tsx",
      "privacy/page.tsx",
      "terms/page.tsx",
      "contact/page.tsx",
      "contact/thanks/page.tsx",
      "(legal)/cookies/page.tsx",
      "blog/page.tsx",
      "blog/[slug]/page.tsx",
      "_components/page.tsx",
      "@modal/page.tsx",
      "feed.xml/route.ts",
      "layout.tsx",
    ]);
    expect(listStaticRoutes(app, ["/contact/thanks/"])).toEqual(["/", "/blog/", "/contact/", "/cookies/", "/privacy/", "/terms/"]);
  });

  it("covers the real site's pages", () => {
    const routes = listStaticRoutes(path.join(process.cwd(), "src", "app"));
    expect(routes).toEqual(expect.arrayContaining(["/", "/experience/", "/blog/", "/contact/", "/privacy/", "/terms/"]));
    expect(routes).not.toContain("/contact/thanks/");
  });
});
