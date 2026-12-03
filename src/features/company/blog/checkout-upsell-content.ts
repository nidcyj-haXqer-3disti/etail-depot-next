import type { BlogArticle } from "./content";

export const checkoutUpsellArticle: BlogArticle = {
  path: "/company/blog/checkout-upsell-contribution",
  title: "The upsell should earn its place at checkout.",
  description: "An offer can raise the average order value and still leave the store with less money. To judge a checkout upsell, count what happens to the original purchases as well as the extra items sold.",
  summary: "Measure checkout upsells against contribution across all checkout starts. A worked comparison shows why a bigger average order is only part of the result.",
  searchTitle: "Checkout Upsells: Calculate Their Real Contribution",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/free-shipping-threshold-margin",
    "/company/blog/heavy-carts-free-shipping-costs",
  ],
  sections: [
    { id: "whole-checkout", title: "Count the original orders, too" },
    { id: "fair-comparison", title: "Give the offer a fair test" },
  ],
  sources: [
    { label: "Baymard Institute: Checkout distractions and interruptions", href: "https://baymard.com/blog/audit-checkout-flow-hidden-friction" },
    { label: "Google Analytics: Measuring checkout steps and refunds", href: "https://support.google.com/analytics/answer/14143583" },
  ],
};
