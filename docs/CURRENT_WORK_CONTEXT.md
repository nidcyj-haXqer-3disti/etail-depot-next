# Current work context

Updated 1 December 2026. This is the public contributor summary. Supplied documents, research, captures and detailed verification receipts remain in the ignored private workspace. Git history preserves earlier status records.

## Active website scope

The traditional marketing website and Trolleys for Agents share one Shell, header, footer, design system and approved service information. Merchant sign in, applications, account operations and payments remain with the approved vendor services. This repository adds no account system, payment backend or database.

The Agents page provides 40 guided paths using 26 ordered task plans, with prerequisites, owners, completion checks and source links. Each plan feeds its visible result, copyable or downloadable brief and static task reference. Choices remain browser local. The page does not access merchant accounts, execute transactions or call an AI service. The optional setup skill stays private and outside the public release.

## Source baseline

The current checkout includes merged PR #80 at `2233a318`, following the shared guidance work in PR #79. The source inventory contains 440 core pages, 4,146 content pages and 4,130 eligible sitemap URLs. All 392 Blog articles and the collection are eligible. Five maintained Developers pages are eligible; the three placeholders, twelve legal or policy pages and the unverified No code checkout experience remain excluded. Production eligibility requires the exact approved site context. Previews retain noindex and an empty sitemap.

These are source facts. The Developers redesign below is local work after PR #80; its hosted behavior has not been verified or published by this task.

## Current local work

All five Developers redesign stages are complete locally:

- Use Getting started, Checkout integration, Payment notifications, Testing and Tools consistently in page headings and navigation. Retain all five existing URLs and section bookmarks.
- Guide approved merchants through the website choice, store and account mapping, separate portal access, payment methods and testing handoff. The standard merchant setup needs no Back Office Operations Portal API integration.
- Explain custom checkout responsibilities across the merchant server, hosted payment form, verified results and payment notifications. Keep shared secret credentials, P12 signing certificates, Response MLE and Apple Pay domain verification distinct.
- Separate sandbox evidence, authorized live checks and the launch decision. Include recovery, duplicate prevention, records, troubleshooting and a redacted support handoff.
- Align the custom Agents task plan and its review dependencies with Checkout integration, Payment notifications and Testing. Verify private skill references against the current pages; the skill itself did not need changes.

A follow-up Developers and Resources review now connects the application guide to postapproval portal access, matches each store and DBA to its MID and gateway account, and hands Shopify and WooCommerce users to Testing and Tools. The platform guides distinguish live setup from sandbox tests and use the approved welcome-email Business Center destination. WooCommerce also identifies the Response MLE certificate separately from API credentials and the Apple Pay domain file. Visible update dates and structured data now use the same revision source. The Help center includes checkout readiness and uncertain-result guidance.

The earlier local ISO source-detail presentation changes remain in the checkout. They preserve pinned definitions, source permissions, licence records and legal content. Pricing, approved provider destinations, the shared classic design, route inventory and account boundaries remain unchanged.

## Minor Developers artwork refinement, 1 December 2026

The Apple Pay disclosure now presents its existing merchant, web team and merchant handoff as a compact numbered diagram. Checkout integration presents authorization, capture, confirmed decline and unresolved outcomes as four separate cards after server verification. The original domain-file distinction, account responsibilities and payment-state safeguards remain. Payment notifications already renders its receipt-processing workflow through the shared guide template, so that diagram is preserved. Testing, Tools, routes and shared styles remain unchanged. No new image download, client script, dependency or provider connection was added.

The task-specific source comparison, initial copy-assertion failure, restored original wording, 56 passing browser checks, 50 responsive views, four checks without JavaScript, 12 accessibility scans and guidance review are recorded privately under `.local/developer-artwork-refinement-20261201/`. A fresh post-artwork run then passed all four required release commands, with 1,093 unit tests, 584 browser tests, two intentional desktop skips and 1,339 accessibility checks. Security and dependency checks passed. Production SEO confirmed 4,130 eligible URLs and preview protections; package validation passed. The exact 42-file manifest, independent review and prepared PR summary are recorded under `.local/push-preparation-final-20261201/`. These receipts supersede earlier package and push-preparation records. No commit, push, merge or deployment occurred; upstream CI and hosted checks remain separate authorized actions.

## Local verification

Stage 5 passed lint, type checking, all 1,093 unit tests, architecture checks and the static build. It also passed 138 desktop and mobile journey checks, 18 accessibility checks across the five Developers pages and Agents, and four page paint and CSS budget checks.

A separate visual review covered all five Developers pages in Chromium at 1440, 390 and 320 pixels and WebKit at 390 pixels. Ten expanded-disclosure accessibility scans passed. The observed views had no horizontal page overflow, page script errors, failed HTTP responses or provider requests. All 708 internal links checked from the five guides and Agents, plus all 21 private skill references, resolved to existing pages and sections.

Production SEO verification passed for all 4,130 eligible canonical URLs, discovery links, sitemap membership and metadata. Preview and unapproved site protections also passed. The normal noindex local build was restored afterward.

The final review found and fixed a maintenance gap: Payment notifications edits now directly flag the custom Agents plan for review. A regression test covers that dependency, and a browser test follows all five guides through to integration support. Detailed evidence is private under `.local/developer-stage5-20261201/`.

The follow-up review covered all eight Developers routes and five primary Resources pages. Its static export audit also covers all 3,706 ISO reference routes. The 210 relevant browser cases passed across the full run and corrected reruns; initial failures were outdated copy and a FAQ locator, not reproduced page failures. All 39 accessibility checks at 1440, 390 and 320 pixels passed, with the six affected guide checks repeated after link styling was refined. Four paint checks and 31 Chromium/WebKit views passed. The visual review made guide handoff links visibly clickable and combined adjacent notes. Detailed coverage, source comparisons and receipts remain private under `.local/developers-resources-alignment-20261201/`.

The combined Developers and Resources release review passed all four required commands: `pnpm verify:public`, `pnpm test:seo:production`, `pnpm package:netlify` and `pnpm verify:package`. The final run passed all 1,093 unit tests, 582 browser tests and 1,339 accessibility checks. Two mobile-only browser cases were intentionally skipped on desktop and passed on mobile. Production verification confirmed all 4,130 eligible canonical URLs, metadata, sitemap membership and discovery links. Preview and unapproved site contexts retain noindex and an empty sitemap.

The initial release run found a critical dependency advisory in `cross-spawn` 7.0.6, used by linting and Netlify packaging tools. A compatible 7.1.2 override and the single lockfile update resolved it. The complete release sequence was rerun successfully, and the final dependency audit reported no known vulnerabilities. No website content or design correction was needed during this combined review.

The final package audit checked all 4,146 content pages, 410,570 internal link occurrences, 13,347 distinct destinations, 141 linked asset paths and all 21 private skill references without an issue. All 37 official documentation URLs checked responded successfully. Source, build and package fingerprints match. Detailed receipts, the initial failure and its correction remain private under `.local/developer-resources-release-check-20261201/`.

The final prepush UI review rendered all 4,146 content URLs at 1440 and 320 pixels and all 440 core pages at 390, 768 and 1024 pixels, for 9,612 viewport observations. The repeat sweep had no layout, image, script or request failures. Visual review covered 228 captures from nonarticle core pages, selected articles and large reference pages, plus 75 WebKit captures across 30 Developers and Resources page/viewport combinations. This is not manual inspection of every reference page or a physical-device performance measurement.

Two scoped refinements keep the checkout code sample focus ring inside its frame and wrap a long ISO source message name on narrow phones without changing its text. The first release run also exposed a timing defect in a source-link spacing test: its two rectangles were sampled during different scroll frames. All 432 same-frame measurements showed no overlap. The test now measures both links together with the original tolerance; six repeated desktop/mobile cases passed.

All four release commands were then rerun successfully against the corrected candidate: 1,093 unit tests, 584 browser tests with two intentional desktop skips, and 1,339 accessibility checks passed. Production SEO, package isolation, all 13,347 distinct internal destinations and 21 private skill references passed. Source, build and package fingerprints match. The initial failure, correction, final receipts and visual report remain private under `.local/final-ui-review-20261201/`. No push, merge or deployment occurred.

These checks validate the documentation website and observed local behavior. They do not establish merchant payment readiness, hosted performance, complete accessibility or Google indexing. CI, deployment and hosted verification remain separate authorized release steps.

## Publication and remaining checks

No push, merge or deployment is authorized by completion of these local stages. Follow the feature branch PR process in [GitHub delivery](GITHUB_DELIVERY.md), run `pnpm verify:public`, `pnpm test:seo:production`, `pnpm package:netlify` and `pnpm verify:package`, then follow the authorized manual Git build in [Netlify deployment](NETLIFY_DEPLOYMENT.md). Record actual CI, merge, deploy and hosted results separately.

Provider account scope, event and signature contracts, sandbox access and authorized live checks still need confirmation for each merchant implementation. The website does not execute these checks. The real calendar booking and confirmation email delivery test remains deferred. No code checkout still needs provider provisioning and a verified live walkthrough. Four Blog factual concerns remain separately recorded in `BLOG_EDITORIAL_REVIEW_NOTES`; indexing authorization does not resolve them.

Use [source precedence](SOURCE_PRECEDENCE.md), [public site architecture](PUBLIC_SITE_ARCHITECTURE.md), [repository guide](REPOSITORY_GUIDE.md) and [project targets](../project-targets.json) for ownership and boundaries. Shared guidance changes follow the [versioned handoff](GITHUB_DELIVERY.md#versioned-guidance-handoff); the owning guide takes precedence over saved briefs or private skill instructions.
