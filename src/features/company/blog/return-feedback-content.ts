import type { BlogArticle } from "./content";

export const returnFeedbackArticle: BlogArticle = {
  path: "/company/blog/return-reasons-product-information",
  title: "What the returns desk knows about your product page",
  description: "Repeated return reasons can reveal missing dimensions, unclear photos or a fulfillment problem. Use the actual purchase record to improve what the next customer understands.",
  summary: "The dimensions were on the page. Customers still misunderstood the size. Read the return comments before deciding that a stricter policy is the answer.",
  searchTitle: "Using Return Reasons to Improve Product Descriptions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/refund-abuse", "/company/blog/compare-processing-quotes-for-a-high-return-store"],
  sections: [
    { id: "read-the-reason", title: "Read past the selected reason" },
    { id: "repair-the-buying-information", title: "Put the answer where the purchase happens" },
    { id: "check-the-next-orders", title: "Give the change a fair test" },
  ],
  sources: [
    { label: "FTC: Advertising claims, overall impressions and clear qualifications", href: "https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" },
    { label: "FTC: Collect necessary information and limit access", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
    { label: "Shopify: Sales reversals, return items and return status", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report" },
    { label: "Trolleys: Original payments and refund outcomes", href: "/services/refunds" },
  ],
};
