/** Former articles with individually reviewed, equivalent Blog replacements.
 * Only exact HTML aliases redirect; obsolete payloads remain retired.
 */
export const ARTICLE_PAGE_MOVES: Readonly<Record<string, string>> = {
  "/guides/stripe-alternatives": "/company/blog/stripe-alternatives",
  "/guides/payment-processing-systems": "/company/blog/payment-processing-systems",
  "/guides/what-is-a-chargeback": "/company/blog/what-is-a-chargeback",
  "/guides/optimize-your-mobile-checkout-experience": "/company/blog/optimize-your-mobile-checkout-experience",
  "/guides/cart-abandonment-vs-checkout-abandonment": "/company/blog/cart-abandonment-vs-checkout-abandonment",
  "/guides/designing-robust-and-predictable-apis-with-idempotency": "/company/blog/payment-api-retries",
  "/guides/how-3d-secure-works": "/company/blog/how-3d-secure-works",
  "/guides/account-takeover-fraud": "/company/blog/account-takeover-fraud",
  "/guides/important-invoice-management-tips": "/company/blog/important-invoice-management-tips",
  "/guides/types-of-invoice-discrepancies": "/company/blog/types-of-invoice-discrepancies",
  "/guides/b2b-payment-methods": "/company/blog/b2b-payment-methods",
  "/guides/ach-debit": "/company/blog/ach-debit",
  "/guides/edi-payment-how-does-it-differ-from-ach-and-eft": "/company/blog/edi-payment-how-does-it-differ-from-ach-and-eft",
  "/guides/pick-the-right-payment-methods-in-a-new-country": "/company/blog/pick-the-right-payment-methods-in-a-new-country",
  "/guides/important-information-about-bic-and-swift-codes": "/company/blog/important-information-about-bic-and-swift-codes",
  "/guides/profit-and-loss-statement": "/company/blog/profit-and-loss-statement",
  "/guides/read-a-balance-sheet": "/company/blog/read-a-balance-sheet",
  "/guides/credit-card-interest": "/company/blog/credit-card-interest",
};

/** Exact former public addresses with reviewed current content equivalents. */
export const CORE_PAGE_MOVES: Readonly<Record<string,string>> = {
  ...ARTICLE_PAGE_MOVES,
  "/resources/blog": "/company/blog",
  "/resources/no-code-checkout-experience": "/use-cases/no-code-checkout-experience",
  "/merchant-onboarding": "/services/merchant-onboarding",
  "/payment-methods": "/services/payment-methods",
  "/ach-payments": "/services/ach-payments",
  "/payouts-and-reconciliation": "/services/payouts",
  "/reconciliation": "/services/reconciliation",
  "/refunds-and-disputes": "/services/refunds",
  "/disputes": "/services/disputes",
  "/credit-card-services": "/services/card-services",
  "/payment-acceptance-service": "/services/merchant-services",
  "/payment-facilitator": "/services/payment-facilitator",
  "/online-businesses": "/use-cases/online-businesses",
  "/software-partners": "/use-cases/software-platforms",
  "/switch-payment-providers": "/use-cases/switch-merchant-services",
  "/payment-partnerships": "/use-cases/software-platforms/partnerships",
  "/platform-payment-models": "/use-cases/software-platforms/payment-models",
  "/help": "/resources/help",
  "/guides": "/resources/guides",
  "/guides/how-to-create-a-payment-link": "/company/blog/how-to-create-a-payment-link",
  "/guides/consuming-webhooks": "/developers/webhooks",
  "/company": "/company/about",
  "/contact": "/company/contact",
  "/trust": "/company/security",
  "/privacy": "/company/privacy",
  "/terms": "/company/terms",
  "/legal": "/company/legal",
  "/legal/merchant-services": "/company/legal/merchant-services",
  "/legal/fees": "/company/legal/fees",
  "/legal/payouts-and-reserves": "/company/legal/payouts-and-reserves",
  "/legal/acceptable-use": "/company/legal/acceptable-use",
  "/legal/software-platforms": "/company/legal/software-platforms",
  "/legal/acquirer-disclosure": "/company/legal/acquirer-disclosure",
  "/legal/merchant-privacy": "/company/legal/merchant-privacy",
  "/legal/data-processing": "/company/legal/data-processing",
  "/legal/security-policy": "/company/legal/security-policy"
};

/** Map trusted content links while retaining section references. External URLs are unchanged. */
export function currentPublicHref(href:string):string {
  const split=href.search(/[?#]/);
  const path=split<0?href:href.slice(0,split);
  const suffix=split<0?"":href.slice(split);
  const reference=/^\/guides\/iso-(?:20022|8583)(?:\/|$)/.test(path);
  return (CORE_PAGE_MOVES[path] ?? (reference?`/resources${path}`:path))+suffix;
}
