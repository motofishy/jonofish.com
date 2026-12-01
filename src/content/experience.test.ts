import { describe, it, expect } from "vitest";
import { experience, chapters } from "./experience";
import { formatMonth } from "@/lib/dates";

const allRoles = experience.flatMap((e) => e.roles);

describe("experience data", () => {
  it("has valid YYYY-MM dates and start <= end", () => {
    for (const r of allRoles) {
      expect(() => formatMonth(r.start)).not.toThrow();
      if (r.end) {
        expect(() => formatMonth(r.end!)).not.toThrow();
        expect(r.start <= r.end).toBe(true);
      }
    }
  });

  it("lists employers newest first by most recent role start", () => {
    const starts = experience.map((e) => e.roles[0].start);
    expect([...starts].sort().reverse()).toEqual(starts);
  });

  it("has exactly one current role, at NTI", () => {
    const current = experience.filter((e) => e.roles.some((r) => r.end === null));
    expect(current.map((e) => e.company)).toEqual(["National Technical Institute"]);
  });

  it("gives every employer a story and a known chapter, and every chapter an employer", () => {
    const ids = new Set(chapters.map((c) => c.id));
    for (const e of experience) {
      expect(e.story.trim().length).toBeGreaterThan(20);
      expect(ids.has(e.chapter)).toBe(true);
    }
    for (const c of chapters) expect(experience.some((e) => e.chapter === c.id)).toBe(true);
  });

  it("keeps chapters in the same order as the employers", () => {
    const order = experience.map((e) => e.chapter).filter((c, i, a) => a.indexOf(c) === i);
    expect(order).toEqual(chapters.map((c) => c.id));
  });

  it("states no percentage figures in the Search Atlas (LinkGraph) story", () => {
    const sa = experience.filter((e) => e.company.includes("Search Atlas"));
    expect(sa.length).toBeGreaterThan(0);
    for (const e of sa) expect(e.story).not.toContain("%");
  });
});
