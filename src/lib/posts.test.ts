import { describe, it, expect, beforeAll, afterAll } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parsePost, readingMinutes, sortPosts, getAllPosts, getPost, getAllTags, postsByTag, todayInLasVegas, type Post, extractFaqs, relatedPosts } from "./posts";

const fm = (extra: string, body = "Hello world.") =>
  `---\ntitle: "T"\ndate: 2026-12-01\nsummary: "S"\ntags: [marketing]\n${extra}---\n${body}\n`;

describe("parsePost", () => {
  it("parses valid front matter", () => {
    const p = parsePost(fm(""), "t");
    expect(p).toMatchObject({ slug: "t", title: "T", date: "2026-12-01", summary: "S", tags: ["marketing"], draft: false });
    expect(p.body.trim()).toBe("Hello world.");
  });
  it("lowercases tags", () => {
    expect(parsePost(fm("").replace("[marketing]", "[Marketing, SEO]"), "t").tags).toEqual(["marketing", "seo"]);
  });
  it("reads draft: true", () => {
    expect(parsePost(fm("draft: true\n"), "t").draft).toBe(true);
  });
  it("rejects a post with no tags", () => {
    expect(() => parsePost(fm("").replace("tags: [marketing]\n", ""), "t")).toThrow(/tags/);
  });
  it("rejects a missing title", () => {
    expect(() => parsePost(fm("").replace('title: "T"\n', ""), "t")).toThrow(/title/);
  });
  it("rejects a bad date", () => {
    expect(() => parsePost(fm("").replace("2026-12-01", "Dec 1"), "t")).toThrow(/date/);
  });
});

describe("readingMinutes", () => {
  it("rounds up at 225 words per minute, minimum 1", () => {
    expect(readingMinutes("word")).toBe(1);
    expect(readingMinutes(Array(226).fill("w").join(" "))).toBe(2);
  });
});

describe("sorting and tags", () => {
  const mk = (slug: string, date: string, tags: string[]): Post =>
    ({ slug, title: slug, date, summary: "", tags, draft: false, body: "", readingMinutes: 1, faqs: [] });
  const posts = [mk("a", "2026-01-01", ["seo"]), mk("b", "2026-03-01", ["tennis", "seo"]), mk("c", "2026-03-01", ["moto"])];

  it("sorts newest first, ties by slug", () => {
    expect(sortPosts(posts).map((p) => p.slug)).toEqual(["b", "c", "a"]);
  });
  it("collects unique sorted tags", () => {
    expect(getAllTags(posts)).toEqual(["moto", "seo", "tennis"]);
  });
  it("filters by tag", () => {
    expect(postsByTag(posts, "seo").map((p) => p.slug)).toEqual(["b", "a"]);
  });
});

describe("getAllPosts / getPost (filesystem)", () => {
  let dir: string;
  beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
    fs.writeFileSync(path.join(dir, "one.md"), fm("").replace("2026-12-01", "2026-11-01"));
    fs.writeFileSync(path.join(dir, "two.md"), fm(""));
    fs.writeFileSync(path.join(dir, "hidden.md"), fm("draft: true\n"));
    fs.writeFileSync(path.join(dir, "notes.txt"), "ignore me");
    fs.writeFileSync(path.join(dir, "later.md"), fm("").replace("2026-12-01", "2099-01-01"));
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  it("returns published .md posts newest first", () => {
    expect(getAllPosts(dir).map((p) => p.slug)).toEqual(["two", "one"]);
  });
  it("hides scheduled posts until their date", () => {
    expect(getAllPosts(dir, "2098-12-31").map((p) => p.slug)).not.toContain("later");
    expect(getAllPosts(dir, "2099-01-01").map((p) => p.slug)[0]).toBe("later");
  });
  it("gets one post by slug", () => {
    expect(getPost("one", dir).date).toBe("2026-11-01");
  });
  it("throws when no published posts exist", () => {
    const empty = fs.mkdtempSync(path.join(os.tmpdir(), "empty-"));
    expect(() => getAllPosts(empty)).toThrow(/at least one/);
    fs.rmSync(empty, { recursive: true, force: true });
  });
});

describe("todayInLasVegas", () => {
  it("uses Las Vegas time, not UTC", () => {
    // 05:00 UTC on Jan 2 is still Jan 1 in Las Vegas.
    expect(todayInLasVegas(new Date("2027-01-02T05:00:00Z"))).toBe("2027-01-01");
    expect(todayInLasVegas(new Date("2027-01-02T09:00:00Z"))).toBe("2027-01-02");
  });
});

describe("extractFaqs", () => {
  it("reads ### questions under the FAQ H2 as plain text and stops at the next H2", () => {
    const body = [
      "Intro paragraph.",
      "## Something else",
      "### Not a question entry",
      "Ignored.",
      "## Frequently asked questions",
      "### Who owns the account?",
      "You do. See the [checklist](/blog/x/) for **details**.",
      "",
      "Second paragraph.",
      "### Empty question?",
      "### What next?",
      "Call me.",
      "## Wrapping up",
      "Closing text.",
    ].join("\n");
    expect(extractFaqs(body)).toEqual([
      { question: "Who owns the account?", answer: "You do. See the checklist for details. Second paragraph." },
      { question: "What next?", answer: "Call me." },
    ]);
  });
  it("returns nothing when there is no FAQ section", () => {
    expect(extractFaqs("## Intro\n### A?\nB.")).toEqual([]);
  });
});

describe("relatedPosts", () => {
  const mk = (slug: string, date: string, tags: string[]) =>
    ({ slug, title: slug, date, summary: "", tags, draft: false, body: "", readingMinutes: 1, faqs: [] });
  const a = mk("a", "2026-12-01", ["marketing", "ppc"]);
  const all = [a, mk("b", "2026-12-02", ["marketing"]), mk("c", "2026-12-03", ["marketing", "ppc"]), mk("d", "2026-12-04", ["tennis"])];
  it("ranks by shared tags, then newest, and skips the post itself and unrelated posts", () => {
    expect(relatedPosts(a, all).map((p) => p.slug)).toEqual(["c", "b"]);
  });
  it("returns nothing when no tags are shared", () => {
    expect(relatedPosts(all[3], all)).toEqual([]);
  });
});
