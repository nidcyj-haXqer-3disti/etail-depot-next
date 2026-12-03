import { describe, expect, it } from "vitest";
import { reviewSearchPolicy, formatSearchReview } from "../../tools/search-review";
import { PUBLIC_CONTENT_PATHS, INDEXABLE_PUBLIC_PATHS } from "../../src/shared/site/public-page-inventory";

type Inputs = NonNullable<Parameters<typeof reviewSearchPolicy>[0]>;
const fixture: Inputs = {
  paths: ["/", "/company/blog", "/company/blog/a", "/developers/testing", "/developers/sdks", "/company/legal"],
  eligiblePaths: ["/", "/company/blog", "/company/blog/a", "/developers/testing"],
  exclusions: [{ path: "/developers/sdks", reason: "developer-review" }, { path: "/company/legal", reason: "legal-policy" }],
  blogPaths: ["/company/blog", "/company/blog/a"], indexableBlogPaths: ["/company/blog", "/company/blog/a"],
  developerPaths: ["/developers/testing", "/developers/sdks"], indexableDeveloperPaths: ["/developers/testing"],
  editorialNotes: { "/company/blog/a": "A factual confirmation remains open." },
};

describe("source search review", () => {
  it("accounts for the exact approved inventory without declaring Google indexing", () => {
    const report = reviewSearchPolicy();
    expect(report.totals).toEqual({ contentPages: 4361, eligiblePages: 4130, excludedPages: 231 });
    expect(report.blog).toEqual({ articles: 607, eligibleArticles: 392, heldArticles: 215 });
    expect(report.developers).toEqual({ pages: 8, eligiblePages: 5 });
    expect(report.pages.map(row => row.path)).toEqual(PUBLIC_CONTENT_PATHS);
    expect(report.pages.filter(row => row.eligibility === "eligible").map(row => row.path)).toEqual(INDEXABLE_PUBLIC_PATHS);
    expect(report.exclusions.filter(row => row.reason === "legal-policy")).toHaveLength(12);
    expect(report.exclusions.filter(row => row.reason === "developer-review")).toHaveLength(3);
    expect(report.exclusions.filter(row => row.reason === "provider-verification")).toHaveLength(1);
    expect(report.editorialNotes).toHaveLength(4);
    expect(report.googleIndexing).toBe("not measured");
    expect(formatSearchReview(report)).toContain("Noindex is not access control.");
  });

  it.each<[string, Partial<Inputs>, RegExp]>([
    ["duplicate canonical", { paths: [...fixture.paths, "/"] }, /Duplicate public path/],
    ["duplicate eligibility", { eligiblePaths: [...fixture.eligiblePaths, "/"] }, /Duplicate eligible path/],
    ["unknown eligibility", { eligiblePaths: [...fixture.eligiblePaths, "/unknown"] }, /Unknown eligible path/],
    ["unknown exclusion", { exclusions: [...fixture.exclusions, { path: "/unknown", reason: "blog-review" }] }, /Unknown excluded path/],
    ["duplicate exclusion", { exclusions: [...fixture.exclusions, fixture.exclusions[0]] }, /Duplicate exclusion/],
    ["contradictory exclusion", { exclusions: [...fixture.exclusions, { path: "/", reason: "blog-review" }] }, /Eligible page has an exclusion/],
    ["unexplained exclusion", { eligiblePaths: fixture.eligiblePaths.filter(path => path !== "/") }, /Excluded page has no reason/],
    ["unapproved Blog eligibility", { indexableBlogPaths: ["/company/blog"] }, /Blog eligibility mismatch/],
    ["stale Developer approval", { indexableDeveloperPaths: [...fixture.indexableDeveloperPaths, "/developers/unknown"] }, /Unknown Developers eligibility entry/],
    ["invalid editorial note", { editorialNotes: { "/unknown": "Check this." } }, /Invalid Blog editorial note/],
    ["query URL", { paths: [...fixture.paths, "/?query=1"] }, /Noncanonical public path/],
  ])("rejects %s", (_label, change, message) => {
    expect(() => reviewSearchPolicy({ ...fixture, ...change })).toThrow(message);
  });

  it("shows a future Blog hold explicitly without silently releasing it", () => {
    const report = reviewSearchPolicy({ ...fixture,
      eligiblePaths: fixture.eligiblePaths.filter(path => path !== "/company/blog/a"),
      indexableBlogPaths: ["/company/blog"],
      exclusions: [...fixture.exclusions, { path: "/company/blog/a", reason: "blog-review" }],
    });
    expect(report.blog).toEqual({ articles: 1, eligibleArticles: 0, heldArticles: 1 });
    expect(report.exclusions.find(row => row.path === "/company/blog/a")?.explanation).toContain("explicit search eligibility review");
  });

  it("keeps editorial notes separate from search holds", () => {
    const report = reviewSearchPolicy(fixture);
    expect(report.editorialNotes[0].blocksIndexing).toBe(false);
    expect(report.exclusions.some(row => row.path === "/company/blog/a")).toBe(false);
    expect(report.blog.eligibleArticles).toBe(1);
  });
});
