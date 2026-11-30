import { describe, expect, it, vi } from "vitest";
import { handlePublicRequest } from "../../netlify/edge-functions/public-boundary";
import { publicPageRedirect } from "../../src/shared/site/public-routes";
import { canonicalOrigin, PUBLIC_INDEXING_APPROVAL } from "../../src/shared/site/public-release";
import { CORE_PUBLIC_PATHS, INDEXABLE_PUBLIC_PATHS, isIndexablePath } from "../../src/shared/site/public-page-inventory";
import { fileDestination, sourceOnlyStaticFile } from "../../tools/file-publication-policy";
import { formatVerificationReport, hostedChecks, runHostedVerification, verificationSummary, verificationUserAgent } from "../../tools/hosted-verification";
import type { VerificationMode, VerificationReport } from "../../tools/hosted-verification";

const sitemapBody = `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${INDEXABLE_PUBLIC_PATHS.map(path => `<url><loc>${new URL(path, canonicalOrigin).href}</loc></url>`).join("")}</urlset>`;
function healthyBody(path: string): string {
  if (path === "/robots.txt") return `User-Agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${canonicalOrigin}/sitemap.xml\n`;
  if (path === "/sitemap.xml") return sitemapBody;
  const directives = isIndexablePath(path) ? "index, follow" : "noindex, nofollow";
  return `<html><head><link href="${new URL(path, canonicalOrigin).href}" rel="canonical"><meta name="robots" content="${directives}"><meta content='${directives}' name='googlebot'></head><body>Private fixture body must not be retained.</body></html>`;
}
function fixture(mode: VerificationMode, mutate?: (path: string, body: string, headers: Headers) => string) {
  const checks = hostedChecks(mode);
  return vi.fn<typeof fetch>().mockImplementation(async input => {
    const url = new URL(String(input));
    expect(url.origin).toBe(canonicalOrigin);
    const check = checks.find(c => c.path === url.pathname)!;
    const headers = new Headers({ ...check.headers, "x-nf-request-id": "request-proof" });
    const body = mode === "health" ? healthyBody(check.path) : "Response body is discarded";
    return new Response(mutate ? mutate(check.path, body, headers) : body, { status: check.status, headers });
  });
}

function firstResponse(mode: VerificationMode, status: number, headers = hostedChecks(mode)[0].headers) {
  return fixture(mode).mockResolvedValueOnce(new Response("Unexpected response", { status, headers }));
}

describe("hosted verification separates expected rejections from failures", () => {
  it("counts overlapping delivery and search failures once in the release total", () => {
    const base = { path: "/", status: 200, headers: {}, startedAt: "2026-12-01T00:00:00Z", finishedAt: "2026-12-01T00:00:01Z", actualStatus: 200, requestId: null };
    const summary = verificationSummary([
      { ...base, issues: ["Unexpected referrer-policy header.", "Search: Expected one absolute, self-referencing canonical URL."] },
      { ...base, path: "/network", actualStatus: null, issues: ["Network, response-body or timeout failure."] },
      { ...base, path: "/held", issues: ["Search: Intentional indexing exclusion is missing."] },
    ]);
    expect(summary).toMatchObject({ checked: 3, unexpectedFailures: 3, deliveryFailures: 2, searchPolicyMismatches: 2, statusCounts: { "200": 2, "network-failure": 1 } });
  });

  it("defaults health planning to registered core pages and discovery files, without negative probes", () => {
    const checks = hostedChecks("health");
    expect(checks.map(c => c.path)).toEqual([...CORE_PUBLIC_PATHS, "/robots.txt", "/sitemap.xml"]);
    expect(checks.every(c => c.status === 200)).toBe(true);
    expect(new Set(checks.map(c => c.path)).size).toBe(checks.length);
  });

  it("caps live boundary probes at five, preserving both manifest checks", () => {
    const checks = hostedChecks("boundaries");
    expect(checks).toHaveLength(5);
    expect(checks.filter(c => c.status === 410)).toHaveLength(2);
    expect(checks.filter(c => c.status === 404)).toHaveLength(3);
    for (const path of ["/tools/reference-release.json", "/reference-release.json"]) expect(checks).toContainEqual(expect.objectContaining({ path, status: 404 }));
  });

  it("keeps expected retirement probes aligned with actual production routing", async () => {
    const environment = { NODE_ENV: "production", APP_ENV: "production", ETAIL_SEARCH_CONTEXT: "production", ETAIL_PUBLIC_ORIGIN: canonicalOrigin };
    for (const check of hostedChecks("boundaries").filter(check => check.status === 410)) {
      expect(publicPageRedirect(check.path)).toBeNull();
      const next = vi.fn(async () => new Response("unexpected"));
      const response = await handlePublicRequest(new Request(canonicalOrigin + check.path), {
        next, site: { id: PUBLIC_INDEXING_APPROVAL.siteId }, deploy: { context: "production" },
      }, environment);
      expect(response.status).toBe(check.status);
      expect(response.headers.has("location")).toBe(false);
      expect(next).not.toHaveBeenCalled();
      for (const [header, value] of Object.entries(check.headers)) expect(response.headers.get(header)).toBe(value);
    }
  });

  it("uses distinct, filterable user agents and rejects unsafe labels", () => {
    expect(verificationUserAgent("health", "run-1")).toBe("EtailDepot-Health-Check/1.0 run/run-1");
    expect(verificationUserAgent("boundaries", "run-1")).toBe("EtailDepot-Boundary-Check/1.0 run/run-1");
    expect(() => verificationUserAgent("health", "run\nInjected: header")).toThrow();
    expect(() => hostedChecks("unknown" as VerificationMode)).toThrow();
  });

  it("makes one credential-free GET per check with manual redirects and no retry", async () => {
    const fetchImpl = fixture("health");
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.passed).toBe(true);
    expect(report.summary.healthyResponses).toBe(hostedChecks("health").length);
    expect(report.summary.expectedBoundaryResponses).toBe(0);
    expect(fetchImpl).toHaveBeenCalledTimes(report.plannedRequests);
    for (const [, options] of fetchImpl.mock.calls) {
      expect(options).toMatchObject({ method: "GET", credentials: "omit", redirect: "manual", headers: { "User-Agent": report.userAgent } });
      expect(options?.body).toBeUndefined();
      expect(options?.signal).toBeInstanceOf(AbortSignal);
    }
    expect(report.results[0]).toMatchObject({ requestId: "request-proof", actualStatus: 200, issues: [] });
    expect(Date.parse(report.results[0].finishedAt)).toBeGreaterThanOrEqual(Date.parse(report.results[0].startedAt));
    expect(JSON.stringify(report)).not.toContain("Private fixture body must not be retained.");
  });

  it.each([
    ["http", "noindex, nofollow"], ["http", "googlebot: none"],
    ["robots", "noindex, follow"], ["robots", "none"],
    ["googlebot", "noindex, nofollow"], ["googlebot", "none"],
  ])("rejects HTTP 200 with %s indexing exclusion %s", async (location, directive) => {
    const fetchImpl = fixture("health", (path, body, headers) => {
      if (path !== "/") return body;
      if (location === "http") { headers.set("x-robots-tag", directive); return body; }
      return location === "robots"
        ? body.replace('<meta name="robots" content="index, follow">', `<meta name="robots" content="${directive}">`)
        : body.replace("<meta content='index, follow' name='googlebot'>", `<meta content="${directive}" name="googlebot">`);
    });
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.passed).toBe(false);
    expect(report.summary.statusCounts).toEqual({ "200": report.plannedRequests });
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.summary.deliveryFailures).toBe(0);
    expect(report.summary.searchPolicyMismatches).toBe(1);
    expect(report.results[0].issues.join(" ")).toMatch(/Search:.*(?:blocks indexing|allowing index)/);
    expect(formatVerificationReport(report)).toContain("Search-policy mismatches: 1");
  });

  it("accepts intentional holds but catches their accidental removal", async () => {
    const held = CORE_PUBLIC_PATHS.find(path => !isIndexablePath(path))!;
    expect(held).toBeTruthy();
    const baseline = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl: fixture("health") });
    expect(baseline.results.find(result => result.path === held)?.issues).toEqual([]);
    const fetchImpl = fixture("health", (path, body) => path === held ? body.replaceAll("noindex, nofollow", "index, follow") : body);
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.results.find(result => result.path === held)?.issues).toContain("Search: Intentional indexing exclusion is missing.");
  });

  it.each(["missing", "relative", "wrong origin", "duplicate"])("rejects %s canonical even with HTTP 200", async variant => {
    const fetchImpl = fixture("health", (path, body) => {
      if (path !== "/") return body;
      if (variant === "missing") return body.replace(/<link[^>]+>/, "");
      if (variant === "relative") return body.replace(`href="${canonicalOrigin}/"`, 'href="/"');
      if (variant === "wrong origin") return body.replace(canonicalOrigin, "https://preview.example.com");
      return body.replace("</head>", `<link rel="canonical" href="${canonicalOrigin}/"></head>`);
    });
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.results[0].issues).toContain("Search: Expected one absolute, self-referencing canonical URL.");
  });

  it("accepts equivalent home canonical and ignores commented or scripted metadata", async () => {
    const fetchImpl = fixture("health", (path, body) => path === "/" ? body.replace(`href="${canonicalOrigin}/"`, `href="${canonicalOrigin}"`)
      .replace("</head>", '<!-- <meta name="robots" content="noindex"> --><script>const markup = \'<link rel="canonical" href="https://example.com">\';</script></head>') : body);
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.passed).toBe(true);
  });

  it.each(["missing", "empty", "extra", "duplicate", "HTML instead of XML", "missing closing tag", "misplaced location"])("rejects %s sitemap membership even with HTTP 200", async variant => {
    const fetchImpl = fixture("health", (path, body) => {
      if (path !== "/sitemap.xml") return body;
      if (variant === "missing") return body.replace(/<url>.*?<\/url>/, "");
      if (variant === "empty") return '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>';
      if (variant === "HTML instead of XML") return '<html><body>Not found</body></html>';
      if (variant === "missing closing tag") return body.replace("</url>", "");
      if (variant === "misplaced location") return body.replace(/<url>(<loc>[^<]*<\/loc>)<\/url><url>(<loc>[^<]*<\/loc>)<\/url>/, "<url>$1$2</url><url></url>");
      const url = variant === "extra" ? `${canonicalOrigin}/retired-article` : `${canonicalOrigin}/`;
      return body.replace("</urlset>", `<url><loc>${url}</loc></url></urlset>`);
    });
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.results.find(result => result.path === "/sitemap.xml")?.issues.join(" ")).toMatch(/Search:.*(?:Sitemap|sitemap)/);
  });

  it.each(["wrong sitemap", "missing sitemap", "block all", "extra blocking group"])("rejects robots.txt with %s", async variant => {
    const fetchImpl = fixture("health", (path, body) => {
      if (path !== "/robots.txt") return body;
      if (variant === "wrong sitemap") return body.replace(canonicalOrigin, "https://preview.example.com");
      if (variant === "missing sitemap") return body.replace(/Sitemap:.*/, "");
      if (variant === "block all") return body.replace("Disallow: /api/", "Disallow: /");
      return body + "\nUser-agent: Googlebot\nDisallow: /\n";
    });
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.results.find(result => result.path === "/robots.txt")?.issues[0]).toContain("approved public crawl rules");
  });

  it("reports deliberate 404/410 responses separately and explains their metric effect", async () => {
    const report = await runHostedVerification({ mode: "boundaries", runId: "unit", fetchImpl: fixture("boundaries") });
    expect(report.passed).toBe(true);
    expect(report.summary).toEqual({ checked: 5, healthyResponses: 0, expectedBoundaryResponses: 5, unexpectedFailures: 0, deliveryFailures: 0, searchPolicyMismatches: 0, statusCounts: { "404": 3, "410": 2 } });
    expect(formatVerificationReport(report)).toContain("Netlify may count these deliberate 4xx");
    expect(formatVerificationReport(report)).toContain("Responses failing release checks: 0");
  });

  it.each([404, 410, 499, 500, 503, 308])("fails an unexpected health HTTP %s even with the checker user agent", async status => {
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl: firstResponse("health", status) });
    expect(report.passed).toBe(false);
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.summary.expectedBoundaryResponses).toBe(0);
    expect(report.summary.statusCounts[String(status)]).toBe(1);
  });

  it.each([200, 404, 308, 500])("fails when an expected 410 becomes HTTP %s", async status => {
    const report = await runHostedVerification({ mode: "boundaries", runId: "unit", fetchImpl: firstResponse("boundaries", status) });
    expect(report.passed).toBe(false);
    expect(report.summary.expectedBoundaryResponses).toBe(4);
  });

  it("fails exposed private files rather than treating any boundary response as expected", async () => {
    const fetchImpl = fixture("boundaries");
    const original = fetchImpl.getMockImplementation()!;
    fetchImpl.mockImplementation((input, options) => new URL(String(input)).pathname === "/tools/reference-release.json"
      ? Promise.resolve(new Response("exposed source", { status: 200 })) : original(input, options));
    const report = await runHostedVerification({ mode: "boundaries", runId: "unit", fetchImpl });
    expect(report.passed).toBe(false);
    expect(report.results.find(r => r.path === "/tools/reference-release.json")?.issues).toContain("Expected HTTP 404; received 200.");
  });

  it("counts a 410 with broken protections as actual 410 traffic AND a failed check", async () => {
    const report = await runHostedVerification({ mode: "boundaries", runId: "unit", fetchImpl: firstResponse("boundaries", 410, {}) });
    expect(report.passed).toBe(false);
    expect(report.summary.statusCounts["410"]).toBe(2);
    expect(report.summary.expectedBoundaryResponses).toBe(4);
    expect(report.results[0].issues).toContain("Unexpected permissions-policy header.");
    expect(report.results[0].issues).toContain("Unexpected x-robots-tag header.");
    expect(report.results[0].issues).toContain("Unexpected cache-control header.");
  });

  it.each([new TypeError("private transport detail"), new DOMException("timeout", "TimeoutError")])("records transport failures without retaining raw error data", async error => {
    const fetchImpl = fixture("health").mockRejectedValueOnce(error);
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl });
    expect(report.passed).toBe(false);
    expect(report.summary.statusCounts["network-failure"]).toBe(1);
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(JSON.stringify(report)).not.toContain("private transport detail");
  });

  it("fails interrupted response bodies even after HTTP 200 headers arrive", async () => {
    const response = new Response(new ReadableStream({ start(controller) { controller.error(new Error("read failed")); } }), { headers: hostedChecks("health")[0].headers });
    const report = await runHostedVerification({ mode: "health", runId: "unit", fetchImpl: fixture("health").mockResolvedValueOnce(response) });
    expect(report.summary.statusCounts["200"]).toBe(report.plannedRequests);
    expect(report.summary.unexpectedFailures).toBe(1);
    expect(report.passed).toBe(false);
  });

  it("saves initial and partial progress without calling incomplete runs successful", async () => {
    const controller = new AbortController();
    const snapshots: VerificationReport[] = [];
    const fetchImpl = fixture("boundaries");
    const report = await runHostedVerification({ mode: "boundaries", runId: "unit", fetchImpl, signal: controller.signal,
      onProgress(progress) {
        snapshots.push(structuredClone(progress));
        if (progress.results.length === 1) controller.abort();
      },
    });
    expect(snapshots[0]).toMatchObject({ complete: false, passed: false, results: [] });
    expect(report).toMatchObject({ complete: false, passed: false });
    expect(report.summary.checked).toBe(1);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(formatVerificationReport(report)).toContain("INCOMPLETE");
  });

  it("keeps tooling and receipts outside the public website", () => {
    expect(fileDestination("tools/hosted-verification.ts")).toBe("repository-only");
    expect(fileDestination(".local/hosted-verification/run-health.json")).toBe("local-only");
    expect(sourceOnlyStaticFile(".local/hosted-verification/run-health.json")).toBe(true);
  });
});
