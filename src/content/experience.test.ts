import { describe, it, expect } from "vitest";
import { experience, FEATURED_EMPLOYERS } from "./experience";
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

  it("features four employers before the toggle", () => {
    expect(FEATURED_EMPLOYERS).toBe(4);
    expect(experience.length).toBeGreaterThan(FEATURED_EMPLOYERS);
  });

  it("states no percentage figures in Search Atlas (LinkGraph) bullets", () => {
    const sa = experience.filter((e) => e.company.includes("Search Atlas"));
    expect(sa.length).toBeGreaterThan(0);
    const bullets = sa.flatMap((e) => [...(e.bullets ?? []), ...e.roles.flatMap((r) => r.bullets ?? [])]);
    expect(bullets.length).toBeGreaterThan(0);
    for (const b of bullets) expect(b).not.toContain("%");
  });
});
