import { describe, expect, it } from "vitest";
import { formatLabel } from "./formatLabel";

describe("formatLabel", () => {
  it("formats a camel-cased field name", () => {
    expect(formatLabel("careerTitle")).toBe("Career Title");
  });

  it("formats a simple field name", () => {
    expect(formatLabel("name")).toBe("Name");
  });
});
