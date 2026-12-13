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
  reviewReference: "2026-12-03: The user approved the local review and search-release preparation for the 215 Blog articles added after the December 1 eligibility decision. Individual content, source, overlap and reader-journey checks support adding these exact routes to the explicit blog-paths.ts allowlist. All 607 current articles and the collection are eligible; future articles still require review and an explicit eligibility addition. Four existing factual-review concerns remain separate nonblocking editorial notes and are not certified by this decision. All five maintained Developers pages remain eligible. At that stage, the candidate contained 4361 content pages and 4345 search eligible URLs. Twelve legal and website policy pages, three Developers placeholders and the unverified No code checkout experience remain noindex. Eight contextual article links improve discovery of relevant detailed guidance. Existing article dates, human-supplied wording, pricing, reference data and legal/source hashes are unchanged. Eighteen legacy article redirects, the exact production guard and preview noindex/empty sitemap remain unchanged. This authorizes local indexing preparation, not push, merge or deployment. 2026-12-05: The user requested No coding Integration under Resources using the supplied Cybersource Pay by Link guide. The reviewed guide at /resources/no-coding-integration is eligible like the existing Resources integration guides and uses masked screenshots with documented Business Center instructions. The candidate contains 4362 content pages and 4346 search eligible URLs. Account enablement remains conditional. The existing No code checkout experience and all other search exclusions remain unchanged. Reference licences, legal hashes, pricing, the exact production guard and preview noindex with an empty sitemap are unchanged. This records local preparation only; push, merge and deployment require separate authorization. 2026-12-13: The user requested an Apple Pay integration guide under Resources based on the supplied document. The guide at /resources/apple-pay-integration is eligible like the existing integration guides after review against official Cybersource and Apple documentation. The candidate contains 4363 content pages and 4347 search eligible URLs. It documents account enrollment, domain verification, checkout configuration and testing without adding a payment runtime or claiming live account validation. Existing search exclusions, legal records, pricing, production guard and preview protections remain unchanged. Local preparation does not authorize publication.",
};
export type Environment = Readonly<Record<string, string | undefined>>;

/** Pure guard for release review/tests; request URLs, forwarded hosts and search parameters are never inputs. */
export function isApprovedSearchRelease(approval: SearchReleaseApproval | null, env: Environment): boolean {
  return Boolean(approval && approval.siteId === targets.netlify.site_id && approval.canonicalOrigin === canonicalOrigin &&
    approval.reviewReference.trim() && env.NODE_ENV === "production" && env.APP_ENV === "production" &&
    env.ETAIL_SEARCH_CONTEXT === "production" && (!env.CONTEXT || env.CONTEXT === "production") &&
    env.SITE_ID === targets.netlify.site_id && env.ETAIL_PUBLIC_ORIGIN === canonicalOrigin);
}
