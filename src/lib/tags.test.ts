import { describe, it, expect } from "vitest";
import { tagLabel } from "./tags";

describe("tagLabel", () => {
  it("maps known tags", () => {
    expect(tagLabel("moto")).toBe("Motorcycles");
    expect(tagLabel("seo")).toBe("SEO");
  });
  it("title-cases unknown tags, splitting on hyphens", () => {
    expect(tagLabel("paid-media")).toBe("Paid Media");
  });
});
