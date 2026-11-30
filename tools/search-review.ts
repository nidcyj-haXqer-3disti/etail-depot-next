import { BLOG_PATHS, INDEXABLE_BLOG_PATHS, BLOG_EDITORIAL_REVIEW_NOTES } from "../src/shared/site/blog-paths.ts";
import { DEVELOPER_PATHS, INDEXABLE_DEVELOPER_PATHS } from "../src/shared/site/developer-paths.ts";
import { PUBLIC_CONTENT_PATHS, INDEXABLE_PUBLIC_PATHS, PUBLIC_SEARCH_EXCLUSIONS, SEARCH_EXCLUSION_REASONS } from "../src/shared/site/public-page-inventory.ts";
import type { SearchExclusionReason } from "../src/shared/site/public-page-inventory.ts";

type Inputs = {
  paths: readonly string[]; eligiblePaths: readonly string[];
  exclusions: readonly { path: string; reason: SearchExclusionReason }[];
  blogPaths: readonly string[]; indexableBlogPaths: readonly string[];
  developerPaths: readonly string[]; indexableDeveloperPaths: readonly string[];
  editorialNotes: Readonly<Record<string, string>>;
};
export const searchReviewInputs: Inputs = {
  paths: PUBLIC_CONTENT_PATHS, eligiblePaths: INDEXABLE_PUBLIC_PATHS,
  exclusions: PUBLIC_SEARCH_EXCLUSIONS, blogPaths: BLOG_PATHS, indexableBlogPaths: INDEXABLE_BLOG_PATHS,
  developerPaths: DEVELOPER_PATHS, indexableDeveloperPaths: INDEXABLE_DEVELOPER_PATHS,
  editorialNotes: BLOG_EDITORIAL_REVIEW_NOTES,
};
function unique(values: readonly string[], label: string): Set<string> {
  const set = new Set(values);
  if (set.size !== values.length) throw new Error(`Duplicate ${label}.`);
  return set;
}
/** Source policy only. No network, file writes or inference of editorial completion or Google indexing. */
export function reviewSearchPolicy(input: Inputs = searchReviewInputs) {
  const paths = unique(input.paths, "public path");
  const eligible = unique(input.eligiblePaths, "eligible path");
  for (const path of paths) {
    if (!path.startsWith("/") || /[?#\\\s]/.test(path) || path.includes("//")) throw new Error(`Noncanonical public path: ${path}`);
  }
  for (const path of eligible) if (!paths.has(path)) throw new Error(`Unknown eligible path: ${path}`);
  const holds = new Map<string, SearchExclusionReason>();
  for (const { path, reason } of input.exclusions) {
    if (!paths.has(path)) throw new Error(`Unknown excluded path: ${path}`);
    if (holds.has(path)) throw new Error(`Duplicate exclusion: ${path}`);
    if (!Object.hasOwn(SEARCH_EXCLUSION_REASONS, reason)) throw new Error(`Unknown exclusion reason: ${path}`);
    if (eligible.has(path)) throw new Error(`Eligible page has an exclusion: ${path}`);
    holds.set(path, reason);
  }
  for (const path of paths) if (!eligible.has(path) && !holds.has(path)) throw new Error(`Excluded page has no reason: ${path}`);
  for (const [label, all, approved] of [
    ["Blog", input.blogPaths, input.indexableBlogPaths],
    ["Developers", input.developerPaths, input.indexableDeveloperPaths],
  ] as const) {
    const family = unique(all, `${label} path`);
    const reviewed = unique(approved, `${label} eligibility entry`);
    for (const path of reviewed) if (!family.has(path)) throw new Error(`Unknown ${label} eligibility entry: ${path}`);
    for (const path of family) {
      if (!paths.has(path)) throw new Error(`Unknown ${label} page: ${path}`);
      if (eligible.has(path) !== reviewed.has(path)) throw new Error(`${label} eligibility mismatch: ${path}`);
    }
  }
  const editorialNotes = Object.entries(input.editorialNotes).map(([path, note]) => {
    if (!input.blogPaths.includes(path) || !note.trim()) throw new Error(`Invalid Blog editorial note: ${path}`);
    return { path, note, blocksIndexing: false };
  });
  const exclusions = input.exclusions.map(entry => ({ ...entry, explanation: SEARCH_EXCLUSION_REASONS[entry.reason] }));
  const articles = input.blogPaths.filter(path => path !== "/company/blog");
  return {
    schemaVersion: 1,
    scope: "Current source eligibility in the approved production context. This is not a release authorization or a live Google observation.",
    googleIndexing: "not measured",
    totals: { contentPages: paths.size, eligiblePages: eligible.size, excludedPages: holds.size },
    blog: { articles: articles.length, eligibleArticles: articles.filter(path => eligible.has(path)).length, heldArticles: articles.filter(path => !eligible.has(path)).length },
    developers: { pages: input.developerPaths.length, eligiblePages: input.developerPaths.filter(path => eligible.has(path)).length },
    exclusions, editorialNotes,
    pages: input.paths.map(path => ({ path, eligibility: eligible.has(path) ? "eligible" : "excluded", reason: holds.get(path) ?? null })),
    safeguards: [
      "Production eligibility still requires the exact approved site, origin and deployment context.",
      "Previews remain noindex with an empty sitemap. Noindex is not access control.",
      "Redirected and retired URLs are outside the current canonical inventory and have separate routing checks.",
      "Adding or completing content requires an explicit review of its intended search status. This report cannot infer content readiness.",
    ],
  };
}
export function formatSearchReview(report: ReturnType<typeof reviewSearchPolicy>): string {
  return [
    "Source search eligibility review",
    report.scope,
    `Canonical content pages: ${report.totals.contentPages}; eligible: ${report.totals.eligiblePages}; intentionally excluded: ${report.totals.excludedPages}.`,
    `Blog articles: ${report.blog.articles}; eligible: ${report.blog.eligibleArticles}; held: ${report.blog.heldArticles}.`,
    `Developers: ${report.developers.eligiblePages} eligible of ${report.developers.pages}.`,
    "Intentional exclusions:",
    ...report.exclusions.map(entry => `  ${entry.path}: ${entry.explanation}`),
    "Editorial notes, separate from indexing decisions:",
    ...report.editorialNotes.map(entry => `  ${entry.path}: ${entry.note}`),
    `Google indexing: ${report.googleIndexing}. Use dated Search Console observations to establish it.`,
    ...report.safeguards,
  ].join("\n");
}
