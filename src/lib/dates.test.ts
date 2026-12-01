import { describe, it, expect } from "vitest";
import { formatMonth, formatRange } from "./dates";

describe("formatMonth", () => {
  it("formats YYYY-MM as short month and year", () => {
    expect(formatMonth("2026-08")).toBe("Aug 2026");
    expect(formatMonth("2005-12")).toBe("Dec 2005");
  });
  it("throws on malformed input", () => {
    expect(() => formatMonth("2026")).toThrow();
  });
});

describe("formatRange", () => {
  it("uses Present for an open role", () => {
    expect(formatRange("2026-08", null)).toBe("Aug 2026 – Present");
  });
  it("formats a closed range", () => {
    expect(formatRange("2024-06", "2026-07")).toBe("Jun 2024 – Jul 2026");
  });
});
