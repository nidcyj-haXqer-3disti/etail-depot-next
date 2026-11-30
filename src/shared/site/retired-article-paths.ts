/** Previously published article namespaces. Reviewed HTML replacements are
 * recorded in ARTICLE_PAGE_MOVES; their obsolete payloads and encoded aliases
 * still return 410. Other unpublished drafts remain absent and return 404.
 */
export const RETIRED_ARTICLE_PATHS = [
  "/guides/stripe-alternatives",
  "/guides/payment-processing-systems",
  "/guides/what-is-a-chargeback",
  "/guides/optimize-your-mobile-checkout-experience",
  "/guides/cart-abandonment-vs-checkout-abandonment",
  "/guides/designing-robust-and-predictable-apis-with-idempotency",
  "/guides/how-3d-secure-works",
  "/guides/account-takeover-fraud",
  "/guides/important-invoice-management-tips",
  "/guides/types-of-invoice-discrepancies",
  "/guides/b2b-payment-methods",
  "/guides/ach-debit",
  "/guides/edi-payment-how-does-it-differ-from-ach-and-eft",
  "/guides/pick-the-right-payment-methods-in-a-new-country",
  "/guides/important-information-about-bic-and-swift-codes",
  "/guides/profit-and-loss-statement",
  "/guides/read-a-balance-sheet",
  "/guides/credit-card-interest"
] as const;
