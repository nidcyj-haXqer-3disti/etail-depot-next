import targets from "../../../project-targets.json" with { type: "json" };

function boundCanonicalOrigin(): string {
  const raw = targets.netlify.canonical_origin;
  const parsed = new URL(raw);
  if (targets.project_key !== "ETAIL_DEPOT_NEXT_GREENFIELD_2026" || !targets.netlify.site_id ||
      parsed.protocol !== "https:" || parsed.origin !== raw || parsed.username || parsed.password ||
      targets.denied.netlify_site_ids.includes(targets.netlify.site_id) || targets.denied.domains.includes(parsed.hostname)) {
    throw new Error("Public metadata requires the recorded, isolated canonical site binding.");
  }
  return parsed.origin;
}
export const canonicalOrigin = boundCanonicalOrigin();
/** Only the recorded production subdomain redirects; preview/deploy URLs stay independent. */
export const defaultOrigin = targets.netlify.default_origin;
if (defaultOrigin !== `https://${targets.netlify.site_name}.netlify.app` || defaultOrigin === canonicalOrigin) {
  throw new Error("The public domain redirect requires the recorded production subdomain.");
}

export interface SearchReleaseApproval {
  siteId: string;
  canonicalOrigin: string;
  reviewReference: string;
}
/** Exact candidate preparation approval; publication still requires a separate release action. */
export const PUBLIC_INDEXING_APPROVAL: SearchReleaseApproval = {
  siteId: "cbbb6c24-9dbc-43a2-9234-e4357b5b5280",
  canonicalOrigin: "https://etaildepot.com",
  reviewReference: "2026-12-01: The user explicitly requested release of all 361 Blog articles still on indexing hold in production. The explicit blog-paths.ts allowlist now admits all 392 current articles and the collection. No current Blog article remains excluded. Four existing factual-review concerns remain recorded separately as nonblocking editorial notes; releasing their indexing holds does not certify or change their wording. Future articles still require an explicit eligibility addition. All five maintained Developers pages remain eligible. The candidate contains 4146 content pages and 4130 search eligible URLs. Twelve legal and website policy pages, three Developers placeholders and the unverified No code checkout experience remain noindex. Eighteen former article HTML URLs retain direct permanent redirects to equivalent Blog pages; obsolete payloads remain retired and submissions are never read or forwarded. Article wording, pricing, dates, reference data and legal/source hashes remain unchanged by this indexing authorization. The exact production guard and preview noindex/empty sitemap remain unchanged. This authorizes local indexing preparation, not push, merge or deployment.",
};
export type Environment = Readonly<Record<string, string | undefined>>;

/** Pure guard for release review/tests; request URLs, forwarded hosts and search parameters are never inputs. */
export function isApprovedSearchRelease(approval: SearchReleaseApproval | null, env: Environment): boolean {
  return Boolean(approval && approval.siteId === targets.netlify.site_id && approval.canonicalOrigin === canonicalOrigin &&
    approval.reviewReference.trim() && env.NODE_ENV === "production" && env.APP_ENV === "production" &&
    env.ETAIL_SEARCH_CONTEXT === "production" && (!env.CONTEXT || env.CONTEXT === "production") &&
    env.SITE_ID === targets.netlify.site_id && env.ETAIL_PUBLIC_ORIGIN === canonicalOrigin);
}
