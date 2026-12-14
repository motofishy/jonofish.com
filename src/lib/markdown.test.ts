import { describe, it, expect } from "vitest";
import { renderMarkdown } from "./markdown";

describe("renderMarkdown", () => {
  it("renders headings with ids and anchor links", async () => {
    const html = await renderMarkdown("## Why it matters");
    expect(html).toContain('id="why-it-matters"');
    expect(html).toContain('href="#why-it-matters"');
  });
  it("supports GFM tables", async () => {
    expect(await renderMarkdown("| a | b |\n|---|---|\n| 1 | 2 |")).toContain("<table>");
  });
  it("does not pass raw HTML through", async () => {
    expect(await renderMarkdown("<script>alert(1)</script>")).not.toContain("<script>");
  });
});

describe("figures", () => {
  it("wraps a titled standalone image in a figure with a caption", async () => {
    const html = await renderMarkdown('![Alt text](/images/a.webp "My caption")');
    expect(html).toContain("<figure>");
    expect(html).toContain('<img src="/images/a.webp" alt="Alt text" loading="lazy" decoding="async">');
    expect(html).toContain("<figcaption>My caption</figcaption>");
  });
  it("leaves untitled images inline but lazy-loaded", async () => {
    const html = await renderMarkdown("![Alt](/a.webp)");
    expect(html).not.toContain("<figure>");
    expect(html).toContain('loading="lazy"');
  });
});
