import { CORE_PUBLIC_PATHS, INDEXABLE_PUBLIC_PATHS, isIndexablePath } from "../src/shared/site/public-page-inventory.ts";
import { canonicalOrigin } from "../src/shared/site/public-release.ts";
import { RETIRED_ARTICLE_PATHS } from "../src/shared/site/retired-article-paths.ts";

export type VerificationMode = "health" | "boundaries";
type Check = { path: string; status: number; headers: Record<string, string> };
export type CheckResult = Check & {
  startedAt: string; finishedAt: string; actualStatus: number | null;
  requestId: string | null; issues: string[];
};
const securityHeaders = {
  "x-content-type-options": "nosniff", "x-frame-options": "DENY", "referrer-policy": "no-referrer",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
};

/** Exhaustive denial/alias checks belong in the local suites, not repeated production traffic. */
export function hostedChecks(mode: VerificationMode): Check[] {
  if (mode === "health") return [...CORE_PUBLIC_PATHS, "/robots.txt", "/sitemap.xml"].map(path => ({ path, status: 200, headers: { ...securityHeaders } }));
  if (mode !== "boundaries") throw new Error("Unknown verification mode.");
  return [
    { path: "/api", status: 410, noStore: true },
    // HTML articles now redirect to reviewed Blog replacements; their old payloads remain retired.
    { path: `${RETIRED_ARTICLE_PATHS[0]}.txt`, status: 410, noStore: true },
    { path: "/tools/reference-release.json", status: 404 },
    { path: "/reference-release.json", status: 404 },
    { path: "/docs/CURRENT_WORK_CONTEXT.md", status: 404, noStore: true },
  ].map(({ path, status, noStore }) => ({ path, status, headers: {
    ...securityHeaders, "x-robots-tag": "noindex, nofollow", ...(noStore ? { "cache-control": "no-store" } : {}),
  } }));
}

// Verify the generated site's discovery contract against this reviewed source revision.
// These checks consume existing GET bodies; they neither request indexing nor retain page content.
function decode(value: string): string {
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (match, entity: string) => {
    if (entity[0] === "#") {
      const point = entity[1].toLowerCase() === "x" ? Number.parseInt(entity.slice(2), 16) : Number.parseInt(entity.slice(1), 10);
      return point <= 0x10ffff ? String.fromCodePoint(point) : match;
    }
    return ({ amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" } as Record<string, string>)[entity.toLowerCase()];
  });
}
function attributes(tag: string): Record<string, string> {
  return Object.fromEntries([...tag.matchAll(/([^\s=<>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map(match => [match[1].toLowerCase(), decode(match[2] ?? match[3] ?? match[4])]));
}
function forbidsIndexing(value: string): boolean { return /(?:^|[\s,:])(?:noindex|none)(?:$|[\s,])/i.test(value); }
function absoluteUrl(value: string): string | null {
  try { return new URL(value).href; } catch { return null; }
}
function discoveryIssues(path: string, body: string, headers: Headers): string[] {
  if (path === "/robots.txt") {
    // Exact current policy: public HTML stays crawlable, including pages carrying noindex.
    const lines = body.split(/\r?\n/).map(line => line.replace(/#.*/, "").trim()).filter(Boolean)
      .map(line => line.replace(/^([^:]+):\s*/, (_, key: string) => `${key.trim().toLowerCase()}:`));
    const expected = ["user-agent:*", "allow:/", "disallow:/api/", `sitemap:${canonicalOrigin}/sitemap.xml`];
    return lines.length === expected.length && expected.every(line => lines.includes(line))
      ? [] : ["robots.txt does not match the approved public crawl rules and sitemap destination."];
  }
  if (path === "/sitemap.xml") {
    const xml = body.replace(/<!--[\s\S]*?-->/g, "").trim();
    if (!/^(?:<\?xml\s[^?]*\?>\s*)?<urlset\b[^>]*>[\s\S]*<\/urlset>$/.test(xml)) return ["Expected the production sitemap urlset."];
    const locations = [...xml.matchAll(/<loc\s*>([^<]*)<\/loc>/g)].map(match => decode(match[1].trim()));
    const actual = new Set(locations);
    const expected = new Set(INDEXABLE_PUBLIC_PATHS.map(path => new URL(path, canonicalOrigin).href));
    const missing = [...expected].filter(url => !actual.has(url)).length;
    const unexpected = [...actual].filter(url => !expected.has(url)).length;
    const duplicates = locations.length - actual.size;
    const issues: string[] = [];
    if (missing || unexpected) issues.push(`Sitemap differs from approved source: ${missing} missing, ${unexpected} unexpected URLs.`);
    if (duplicates) issues.push(`Sitemap contains ${duplicates} duplicate URLs.`);
    const entries = [...xml.matchAll(/<url(?:\s[^>]*)?>([\s\S]*?)<\/url>/g)];
    if (entries.length !== (xml.match(/<url(?:\s[^>]*)?>/g) ?? []).length
      || entries.length !== (xml.match(/<\/url>/g) ?? []).length
      || entries.length !== locations.length
      || entries.some(entry => [...entry[1].matchAll(/<loc\s*>([^<]*)<\/loc>/g)].length !== 1)) {
      issues.push("Sitemap entries must be closed and each have one location.");
    }
    return issues;
  }
  const head = body.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i)?.[1]
    ?.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  if (!head) return ["HTML head is missing."];
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(match => attributes(match[0]));
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(match => attributes(match[0]));
  const canonicals = links.filter(link => link.rel?.toLowerCase().split(/\s+/).includes("canonical"));
  const issues: string[] = [];
  if (canonicals.length !== 1 || absoluteUrl(canonicals[0]?.href ?? "") !== new URL(path, canonicalOrigin).href) {
    issues.push("Expected one absolute, self-referencing canonical URL.");
  }
  const headerBlocksIndexing = forbidsIndexing(headers.get("x-robots-tag") ?? "");
  const robots = metas.filter(meta => ["robots", "googlebot"].includes(meta.name?.toLowerCase()));
  if (isIndexablePath(path)) {
    if (headerBlocksIndexing) issues.push("HTTP X-Robots-Tag blocks indexing on an eligible page.");
    for (const name of ["robots", "googlebot"]) {
      const values = robots.filter(meta => meta.name.toLowerCase() === name).map(meta => meta.content ?? "");
      const directives = (values[0] ?? "").toLowerCase().split(/\s*,\s*/);
      if (values.length !== 1 || !directives.includes("index") || !directives.includes("follow") || forbidsIndexing(values[0] ?? "") || directives.includes("nofollow")) {
        issues.push(`Expected one ${name} meta tag allowing index and follow on an eligible page.`);
      }
    }
  } else if (!headerBlocksIndexing && !robots.some(meta => forbidsIndexing(meta.content ?? ""))) {
    issues.push("Intentional indexing exclusion is missing.");
  }
  return issues;
}

export function verificationUserAgent(mode: VerificationMode, runId: string): string {
  if (!/^[a-zA-Z0-9-]{1,80}$/.test(runId)) throw new Error("Invalid verification run ID.");
  if (mode !== "health" && mode !== "boundaries") throw new Error("Unknown verification mode.");
  return `EtailDepot-${mode === "health" ? "Health" : "Boundary"}-Check/1.0 run/${runId}`;
}

export function verificationSummary(results: CheckResult[]) {
  const statusCounts: Record<string, number> = {};
  for (const result of results) {
    const key = result.actualStatus === null ? "network-failure" : String(result.actualStatus);
    statusCounts[key] = (statusCounts[key] ?? 0) + 1;
  }
  return {
    checked: results.length,
    healthyResponses: results.filter(r => r.status === 200 && r.issues.length === 0).length,
    expectedBoundaryResponses: results.filter(r => r.status >= 400 && r.issues.length === 0).length,
    unexpectedFailures: results.filter(r => r.issues.length > 0).length,
    // Categories can overlap on one response; unexpectedFailures counts each response once.
    deliveryFailures: results.filter(r => r.issues.some(issue => !issue.startsWith("Search:"))).length,
    searchPolicyMismatches: results.filter(r => r.issues.some(issue => issue.startsWith("Search:"))).length,
    // Keep actual traffic independent of assertions, including a 410 with invalid headers.
    statusCounts,
  };
}

export type VerificationReport = {
  schemaVersion: number; mode: VerificationMode; runId: string; userAgent: string;
  origin: string; startedAt: string; finishedAt: string | null;
  plannedRequests: number; complete: boolean; passed: boolean;
  summary: ReturnType<typeof verificationSummary>; results: CheckResult[];
};

type RunOptions = {
  mode: VerificationMode; runId: string; signal?: AbortSignal;
  fetchImpl?: typeof fetch; onProgress?: (report: VerificationReport) => void;
};

/** GET only, pinned origin, no cookies/credentials, redirects, retries or response-body retention. */
export async function runHostedVerification({ mode, runId, signal, fetchImpl = fetch, onProgress }: RunOptions): Promise<VerificationReport> {
  const plan = hostedChecks(mode);
  const report: VerificationReport = {
    schemaVersion: 1, mode, runId, userAgent: verificationUserAgent(mode, runId), origin: canonicalOrigin,
    startedAt: new Date().toISOString(), finishedAt: null, plannedRequests: plan.length,
    complete: false, passed: false, summary: verificationSummary([]), results: [],
  };
  onProgress?.(report); // A saved initial receipt stays incomplete if the process is killed.
  for (const check of plan) {
    if (signal?.aborted) break;
    const result: CheckResult = { ...check, startedAt: new Date().toISOString(), finishedAt: "", actualStatus: null, requestId: null, issues: [] };
    try {
      const timeout = AbortSignal.timeout(15_000);
      const response = await fetchImpl(new URL(check.path, canonicalOrigin), {
        method: "GET", redirect: "manual", credentials: "omit",
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        headers: { "User-Agent": report.userAgent },
      });
      result.actualStatus = response.status;
      result.requestId = response.headers.get("x-nf-request-id");
      if (response.status !== check.status) result.issues.push(`Expected HTTP ${check.status}; received ${response.status}.`);
      for (const [header, expected] of Object.entries(check.headers)) {
        if (response.headers.get(header)?.toLowerCase() !== expected.toLowerCase()) result.issues.push(`Unexpected ${header} header.`);
      }
      // Drain fully before validation to avoid creating client-aborted requests.
      const body = await response.text();
      if (mode === "health" && response.status === 200) {
        result.issues.push(...discoveryIssues(check.path, body, response.headers).map(issue => `Search: ${issue}`));
      }
    } catch {
      result.issues.push(signal?.aborted ? "Check interrupted." : "Network, response-body or timeout failure.");
    }
    result.finishedAt = new Date().toISOString();
    report.results.push(result);
    report.summary = verificationSummary(report.results);
    onProgress?.(report);
  }
  report.finishedAt = new Date().toISOString();
  report.complete = report.results.length === plan.length && !signal?.aborted;
  report.passed = report.complete && report.summary.unexpectedFailures === 0;
  onProgress?.(report);
  return report;
}

export function formatVerificationReport(report: VerificationReport): string {
  return [
    `${report.mode.toUpperCase()} checks: ${report.passed ? "PASS" : report.complete ? "FAIL" : "INCOMPLETE"}`,
    `UTC window: ${report.startedAt} to ${report.finishedAt ?? "in progress"}`,
    `User-Agent: ${report.userAgent}`,
    `Requests completed: ${report.summary.checked}/${report.plannedRequests}`,
    `Healthy responses: ${report.summary.healthyResponses}`,
    `Expected boundary responses: ${report.summary.expectedBoundaryResponses}`,
    `Responses failing release checks: ${report.summary.unexpectedFailures}`,
    `Delivery/security failures: ${report.summary.deliveryFailures}`,
    `Search-policy mismatches: ${report.summary.searchPolicyMismatches}`,
    "Failure categories can overlap. Search-policy mismatches are not HTTP errors or proof of Google indexing status.",
    `Actual HTTP results: ${JSON.stringify(report.summary.statusCounts)}`,
    ...(report.mode === "boundaries" ? ["Netlify may count these deliberate 4xx responses in its traffic totals. Correlate this exact User-Agent and UTC window; do not exclude other failures."] : []),
    ...report.results.filter(r => r.issues.length).map(r => `${r.path}: ${r.issues.join(" ")}`),
    ...(report.mode === "health" ? [
      "Scope: core-page HTTP/security, indexing directives and canonicals; exact sitemap membership and crawl rules. Does not establish Google indexing/ranking or replace full content, asset, reference-page, desktop/mobile or booking checks.",
    ] : ["Scope: representative retirement and private-file protections only."]),
  ].join("\n");
}
