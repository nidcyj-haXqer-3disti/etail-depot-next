import type { BlogArticle } from "./content";

export const negotiatedPriceRecoveryArticle: BlogArticle = {
  path: "/company/blog/preserve-agreed-price-payment-recovery",
  title: "The agreed price should survive the next payment step.",
  description: "A replacement payment request or later capture can lose an agreed discount. Keep the recorded offer, order details and current payment result connected before collecting money.",
  summary: "Recovering a failed payment should not make the buyer negotiate the same purchase with a second employee.",
  searchTitle: "Preserve Agreed Prices During Payment Recovery and Capture",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-to-create-a-payment-link", "/company/blog/checkout-session-expiry-recovery"],
  sections: [
    { id: "recorded-offer", title: "The replacement request needs a source of truth" },
    { id: "rebuilding-the-order", title: "A copied order can change the bargain" },
    { id: "before-capture", title: "Check the agreed amount again before capture" },
    { id: "one-purchase", title: "Keep the recovery attached to one purchase" },
  ],
  sources: [
    { label: "Shopify: Draft order duplication, custom prices and price locks", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft" },
    { label: "Shopify: Invoice and checkout link pricing settings", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/send-draft" },
    { label: "Shopify: Discounts and restrictions when editing orders", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations" },
    { label: "Shopify: Authorized amounts and manual payment capture", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/capturing-payments" },
  ],
};
