import type { BlogArticle } from "./content";

export const giftCardCashTimingArticle: BlogArticle = {
  path: "/company/blog/gift-card-sales-redemption-cash-timing",
  title: "Gift card cash arrives before the work is finished",
  description: "Gift card sales can fund one season while their redemptions create costs in another. Separate cash collected, value issued and the cost of delivering the later purchase.",
  summary: "A successful gift card campaign brings money forward. The business still has to serve the person who uses that value later, often without collecting the full order amount again.",
  searchTitle: "Gift Card Sales and Redemptions: Cash Flow Timing",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/store-credit-and-card-order-payments", "/company/blog/calculate-working-capital"],
  sections: [
    { id: "cash-and-value", title: "Value issued is not cash collected" },
    { id: "redemption-season", title: "The next season inherits the promise" },
  ],
  sources: [
    { label: "Shopify: Gift card sales, payments and redemption reports", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report" },
    { label: "Shopify: Gift cards issued without receiving payment", href: "https://help.shopify.com/en/manual/products/gift-card-products/issue-gift-card" },
  ],
};
