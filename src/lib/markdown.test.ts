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
