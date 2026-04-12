import { describe, expect, it } from "vitest";
import * as d3 from "d3";
import quotes from "../data/quotes";
import birthData2011 from "../data/birthData2011";
import type { QuoteRating } from "../data/types";

const ratings: QuoteRating[] = ["G", "PG", "PG-13", "R"];

describe("quotes dataset", () => {
  it("uses only known MPAA-style ratings", () => {
    for (const q of quotes) {
      expect(ratings).toContain(q.rating);
    }
  });
});

describe("birthData2011 dataset", () => {
  it("has life expectancy extent that bounds every row", () => {
    const extent = d3.extent(birthData2011, (d) => d.lifeExpectancy);
    expect(extent[0]).toBeDefined();
    expect(extent[1]).toBeDefined();
    const [lo, hi] = extent as [number, number];
    for (const row of birthData2011) {
      expect(row.lifeExpectancy).toBeGreaterThanOrEqual(lo);
      expect(row.lifeExpectancy).toBeLessThanOrEqual(hi);
    }
  });
});
