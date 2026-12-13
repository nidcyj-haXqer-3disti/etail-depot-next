# Etail Depot public website

Read `project-targets.json`, `docs/CURRENT_WORK_CONTEXT.md`, `docs/SOURCE_PRECEDENCE.md`, `docs/PUBLIC_SITE_ARCHITECTURE.md` and `docs/REPOSITORY_GUIDE.md` before changes.

## Scope

Only the public website and approved vendor links are active. The exact page inventory and approved legal/reference scope are recorded in `tools/reference-release.json`. Preparation is authorized; pushing, merging and deploying need applicable release authorization. Do not infer publication from a passing local check.

Preserve one Shell, header, footer and design system. Read `docs/PAGE_PAINT_STANDARDS.md` before changes affecting artwork or page loading. Preserve pricing, eligibility and source notes. Use plain language and avoid dash punctuation in authored public prose. Technical identifiers, URLs, licence notices, addresses and mathematical notation keep their required characters.

No Etail account application, checkout processing, API, KYC, ledger, database adapter or payment runtime may be added. Merchant sign in and registration use the fixed Welcome page at https://merchantapp.io/etaildepot/UserAccount/Login without referrers or forwarded input. Card applications remain closed. Keep the enabled Netlify Emails extension and its settings; only its pinned authenticated POST handler is allowed.

## Boundaries

Use only the exact repository and site IDs in `project-targets.json`. Preserve denied projects, data, Identity, DNS, email records and resources. Do not modify archived migrations. Retirement routing is read only and must never read or forward submitted bodies. Preserve the exact production indexing guard, preview noindex and empty preview sitemap.

Independent 8583 sources are distinct from ISO republication permission. Keep the excluded reproduced tables out of public source and packages. New reference data requires source, licence and scope review.

## Subagent collaboration

Use subagents when they materially improve speed, coverage or independent review, especially for website audits, major changes and difficult investigations. Small, self-contained edits can stay with the main agent.

Give each subagent a clear task, scope and expected result. Divide independent work and assign file ownership before parallel edits. Coordinate shared browser state, builds and performance measurements to avoid conflicts or unreliable results.

The main agent remains responsible for the final result. Review delegated findings, evidence and exact diffs; verify conclusions, resolve conflicting recommendations and run appropriate checks on the combined changes. Do not treat subagent agreement as proof of correctness. All agents follow the same project boundaries and release authorization requirements.

## Delivery

Use pinned Node, pnpm and one lockfile. Read installed Next.js documentation before framework changes. Use a feature branch and review the exact diff. No force push or direct main feature changes.

Run `pnpm verify:public`, `pnpm test:seo:production`, `pnpm package:netlify` and `pnpm verify:package` for release candidates. Record failures, corrections, final results and remaining hosted checks. Preserve the manual publication process in `docs/NETLIFY_DEPLOYMENT.md`. For hosted checks, use its separate health and boundary commands. Keep exhaustive negative tests local; report expected 404/410 probes separately from unexpected failures, with the run ID and UTC window. Never describe the aggregate Netlify error percentage as visitor failure without checking the requests.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
