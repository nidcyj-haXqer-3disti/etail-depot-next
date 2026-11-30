# Current work context

Updated 1 December 2026. This is the public contributor summary. Detailed research, supplied material, per article decisions, captures and verification receipts remain in the ignored private workspace. Git history preserves earlier public status records.

## Active website scope

The traditional marketing website and Trolleys for Agents share one Shell, header, footer, design system and approved service information. Merchant sign in, applications, account operations and payments remain with the approved vendor services. This repository adds no account system, payment backend or database.

The Agents page provides 40 guided paths with ordered task plans, prerequisites, owners, completion checks and source links. The same plan feeds its visible result, copyable or downloadable brief and static task reference. Choices remain browser local. The page does not access merchant accounts, execute transactions or call an AI service. The optional setup skill stays private and outside the public release.

## Published baseline

PR #79 published the shared human guidance and Agents task plans on 24 November 2026. The published inventory contains 440 core pages, 4,146 content pages and 3,769 eligible sitemap URLs. Blog has 392 accessible articles, with 31 eligible and 361 held. Five maintained Developers pages are eligible; three placeholders remain excluded. Published source and the current candidate are separate states.

The published guidance distinguishes another website for an existing DBA from an additional DBA, identifies the documented WooCommerce plugin, and retains Shopify ownership and setup prerequisites. Provider enablement, launch checks and recovery requirements still apply.

## Prepared release candidate

The current local candidate includes these reviewed changes:

- Admit all 392 current Blog articles plus the collection to search, as explicitly requested. Keep all articles on the existing single Blog collection page. Future Blog and Developers additions still require explicit eligibility review.
- Complete the five editorial batches covering 376 articles: 82 received focused improvements and 294 retained their prose. Preserve the opening sixteen supplied articles. Four factual concerns remain separately recorded in `BLOG_EDITORIAL_REVIEW_NOTES`; indexing authorization does not certify or resolve them.
- Prepare 4,130 eligible sitemap URLs without adding content routes. Retain sixteen exclusions: twelve legal or policy pages, three Developers placeholders and the unverified No code checkout experience. Preserve the exact production guard and preview noindex with an empty sitemap.
- Redirect eighteen former guide HTML addresses directly to equivalent Blog articles. Preserve known old section bookmarks with native targets. Removed worksheet and Clarity sections fall back to the article heading. Obsolete navigation payloads remain retired, and submitted bodies are never read or forwarded.
- Add reviewed reading context and editorial notes to existing ISO reference pages, with related metadata and revision updates. Preserve pinned reference definitions, source permissions, licence records and legal content.
- Improve the existing No code checkout experience draft and setup explanation. Provider availability and the live workflow remain unverified; no payment link, QR transaction or checkout runtime is enabled.
- Explain intentional search exclusions in the shared inventory. Add the read only `pnpm review:search` check to public verification. Hosted diagnostics distinguish delivery or security failures, search policy mismatches and expected boundary probes, and record the compared source fingerprint.

Pricing, approved provider destinations, the shared classic design and the account boundary remain unchanged. Article modification dates advance only for substantive changes, not for rebuilding or releasing indexing holds.

## Candidate verification

All four release gates passed against the candidate's active source: `pnpm verify:public`, `pnpm test:seo:production`, `pnpm package:netlify` and `pnpm verify:package`. Results include 1,092 unit tests, 574 browser checks and 1,339 accessibility checks. Two desktop skips cover mobile specific controls tested in the mobile suite. Security checks passed and the dependency audit reported no known vulnerabilities.

Production SEO verified all 4,130 eligible canonical URLs, their discovery links, sitemap membership and metadata, plus preview and unapproved site protections. Source, export and package fingerprints match. The subsequent documentation cleanup does not change the tested active source. These are local checks, not a claim of hosted behavior, field performance, complete accessibility or Google ranking.

The shared guidance review validated the three pilots and 40 Agents paths. No mapped guide, task plan source or private skill citation source changed against the published baseline. Private skill references were checked locally; no new provider procedure or account readiness was established. All detailed evidence stays private.

## Publication and remaining checks

This candidate is prepared locally. Preparation and passing checks do not authorize pushing, merging or deploying. Follow the feature branch PR process in [GitHub delivery](GITHUB_DELIVERY.md), then the authorized manual Git build in [Netlify deployment](NETLIFY_DEPLOYMENT.md). Record the actual CI, merge, deploy and hosted results separately.

After an authorized deployment, verify the exact deployed candidate with the separate health and boundary checks. Check actual Google indexing through dated Search Console observations after recrawling; source eligibility alone does not establish indexing or traffic.

The real calendar booking and confirmation email delivery test remains deferred. No code checkout still needs the provisioned provider workflow and live walkthrough. Keep these limitations separate from the completed website checks and do not enable financial operations in this repository.

Use [source precedence](SOURCE_PRECEDENCE.md), [public site architecture](PUBLIC_SITE_ARCHITECTURE.md), [repository guide](REPOSITORY_GUIDE.md) and [project targets](../project-targets.json) for ownership and boundaries. Future shared guidance changes follow the [versioned handoff](GITHUB_DELIVERY.md#versioned-guidance-handoff); the owning guide takes precedence over saved briefs or private skill instructions.
