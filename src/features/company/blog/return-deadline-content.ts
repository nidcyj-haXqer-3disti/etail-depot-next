import type { BlogArticle } from "./content";

export const returnDeadlineArticle: BlogArticle = {
  path: "/company/blog/return-deadlines-holiday-extensions-labels",
  title: "Before calling a return late, decide which date matters",
  description: "A return request, carrier handoff and warehouse receipt happen on different dates. Apply the original terms, holiday extensions and usable shipping instructions to the actual order.",
  summary: "The customer asked on time. The parcel arrived later. Before rejecting the return, establish which event the deadline covered and what your business promised.",
  searchTitle: "Return Deadlines, Holiday Extensions and Expired Labels",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/return-terms-before-purchase", "/company/blog/return-parcel-warehouse-refund-handoff"],
  sections: [
    { id: "which-date-matters", title: "Find the deadline that belongs to this order" },
    { id: "the-holiday-promise", title: "A holiday extension must reach the people enforcing it" },
    { id: "the-label-is-another-clock", title: "An expired label is a shipping problem to investigate" },
  ],
  sources: [
    { label: "Shopify: Return windows, delivery dates and changes to rules", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules" },
    { label: "Shopify: Return labels, download links and expiration", href: "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/return-labels" },
    { label: "Michigan Attorney General: Return terms, holiday policies and defective goods", href: "https://www.michigan.gov/consumerprotection/protect-yourself/consumer-alerts/shopping/avoiding-unhappy-returns" },
    { label: "FTC: Warranty coverage and unresolved product problems", href: "https://consumer.ftc.gov/articles/warranties" },
    { label: "Trolleys: The original payment and refund outcome", href: "/services/refunds" },
  ],
};
