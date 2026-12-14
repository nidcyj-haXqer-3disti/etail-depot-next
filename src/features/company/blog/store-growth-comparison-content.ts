import type { BlogArticle } from "./content";

export const storeGrowthComparisonArticle: BlogArticle = {
  path: "/company/blog/same-store-payment-growth-comparison",
  title: "The new store grew the total. What happened to the others?",
  description: "Opening another store can raise total payment volume while existing stores weaken. Separate expansion from comparable activity before choosing the next business move.",
  summary: "A larger total can contain a smaller existing business. Keep store identity and reporting definitions consistent so growth leads to the right decision.",
  searchTitle: "Comparing Payment Growth Across the Same Stores and DBAs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-analytics", "/company/blog/compare-sales-channels-payment-records"],
  sections: [
    { id: "two-results-one-total", title: "The total and the existing stores tell different stories" },
    { id: "keep-the-business-identifiable", title: "A new account number is not a new store" },
    { id: "keep-the-measure-consistent", title: "Check whether the measurement changed too" },
  ],
  sources: [
    { label: "Shopify: Sales measures and renamed fields", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report" },
    { label: "Trolleys: Store, DBA and merchant account mapping", href: "/developers/getting-started#integration-access" },
    { label: "Trolleys: Merchant and gateway reconciliation", href: "/services/reconciliation" },
  ],
};
