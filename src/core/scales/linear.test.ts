import { describe, expect, it } from "vitest";
import { extent, linearScale, padDomain } from "./linear";

describe("linear scale", () => {
  it("computes extent", () => {
    expect(extent([3, 1, 2])).toEqual([1, 3]);
    expect(extent([])).toEqual([0, 1]);
  });

  it("maps domain to range", () => {
    const s = linearScale([0, 100], [0, 400]);
    expect(s(50)).toBe(200);
    expect(s.invert(200)).toBe(50);
  });

  it("pads domain", () => {
    const [a, b] = padDomain([10, 20], 0.1);
    expect(a).toBeLessThan(10);
    expect(b).toBeGreaterThan(20);
  });
});
