import type { BlogArticle } from "./content";

export const channelPaymentAttributionArticle: BlogArticle = {
  path: "/company/blog/compare-sales-channels-payment-records",
  title: "The website sold it. The store finished it. Count the order once.",
  description: "An order can cross sales channels, payment methods and fulfillment locations. Compare their results without counting the purchase twice or rewriting its payment history.",
  summary: "Where a customer ordered, how they paid and which location did the work are different facts. Keeping them separate makes channel comparisons more useful.",
  searchTitle: "Comparing Online and Store Sales With Payment Records",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/accept-payments-online-and-in-person", "/company/blog/merchant-id"],
  sections: [
    { id: "same-order-different-questions", title: "The same order can answer different questions" },
    { id: "work-moves-history-stays", title: "Moving the work should preserve its history" },
    { id: "the-missing-phone-order", title: "A phone order can be missing only from the filter" },
  ],
  sources: [
    { label: "Shopify: Sales reports and sales channel definitions", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report" },
    { label: "Shopify: Payment methods, sales channels and finance reports", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report" },
    { label: "Shopify: Changing a fulfillment location", href: "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment" },
    { label: "Shopify: Draft orders for phone, email and in person sales", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders" },
  ],
};
