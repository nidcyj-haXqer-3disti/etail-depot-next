import type { BlogArticle } from "./content";

export const shopifyFinalAmountArticle: BlogArticle = {
  path: "/company/blog/shopify-payment-test-final-amount",
  title: "A successful payment can hide a missing shipping quote",
  description: "Shopify payment tests need to establish which shipping rate, discounts and tax treatment produced the final amount. A completed charge can conceal an untested dependency.",
  summary: "A checkout can finish even when the shipping app you meant to test did not supply the rate. Trace the price components before treating a successful payment as proof that the purchase worked.",
  searchTitle: "Shopify Payment Tests for Shipping, Discounts and Tax Exemptions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-review-before-seasonal-promotion", "/company/blog/shopify-gateway-one-cent-difference"],
  sections: [
    { id: "which-shipping-rate", title: "Establish which delivery price reached checkout" },
    { id: "discount-actually-applied", title: "Follow the discount into the order" },
    { id: "recognize-the-tax-customer", title: "Prove the intended tax treatment" },
    { id: "accept-the-result", title: "Accept the complete result" },
  ],
  sources: [
    { label: "Shopify: When backup shipping rates replace unavailable quotes", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/backup-rates" },
    { label: "Shopify: Discount combinations and application order", href: "https://help.shopify.com/en/manual/discounts/discount-combinations" },
    { label: "Shopify: Customer tax exemptions and tax inclusive pricing", href: "https://help.shopify.com/en/manual/taxes/tax-overrides" },
  ],
};
