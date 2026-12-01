/** Public information pages only. Etail APIs and developer products are not available. */
export const DEVELOPER_PAGES = [
  {slug:"getting-started",label:"Getting started",href:"/developers/getting-started"},
  {slug:"api-reference",label:"Checkout integration",href:"/developers/api-reference"},
  {slug:"sdks",label:"SDKs",href:"/developers/sdks"},
  {slug:"webhooks",label:"Payment notifications",href:"/developers/webhooks"},
  {slug:"testing",label:"Testing",href:"/developers/testing"},
  {slug:"developer-tools",label:"Tools",href:"/developers/developer-tools"},
  {slug:"changelog",label:"Changelog",href:"/developers/changelog"},
  {slug:"api-status",label:"API status",href:"/developers/api-status"},
] as const;
export type DeveloperSlug = typeof DEVELOPER_PAGES[number]["slug"];
export const DEVELOPER_PATHS = DEVELOPER_PAGES.map(page=>page.href);

/** Reviewed merchant integration guidance; no Etail API product is implied. */
export const INDEXABLE_DEVELOPER_PATHS: readonly string[] = [
  "/developers/getting-started",
  "/developers/api-reference",
  "/developers/webhooks",
  "/developers/testing",
  "/developers/developer-tools",
];
/** Future pages are held until individually reviewed, regardless of navigation. */
export const DRAFT_DEVELOPER_PATHS: readonly string[] = DEVELOPER_PATHS.filter(path => !INDEXABLE_DEVELOPER_PATHS.includes(path));

/** Keep published page addresses separate from the links shown in shared navigation. */
export const DEVELOPER_NAVIGATION = DEVELOPER_PAGES.filter(page=>
 !["sdks","changelog","api-status"].includes(page.slug)
);

/** Path-only redirects preserve incoming section bookmarks; no request input is forwarded. */
export const DOCUMENTATION_REDIRECTS: Readonly<Record<string,string>> = {
 "/docs":"/developers/getting-started",
 "/docs/merchant-onboarding":"/resources/merchant-account-setup",
 "/docs/integration-access":"/developers/getting-started",
 "/docs/checkout":"/developers/getting-started",
 "/docs/payment-status":"/developers/api-reference",
 "/docs/refunds-and-disputes":"/developers/api-reference",
 "/docs/payouts":"/developers/api-reference",
 "/docs/webhooks":"/developers/webhooks",
 "/docs/testing-and-launch":"/developers/testing",
 "/docs/payment-requests":"/developers/developer-tools",
};
