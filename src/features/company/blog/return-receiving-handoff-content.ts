import type { BlogArticle } from "./content";

export const returnReceivingHandoffArticle: BlogArticle = {
  path: "/company/blog/return-parcel-warehouse-refund-handoff",
  title: "The return arrived. Why is nobody ready to refund it?",
  description: "A delivered return still needs to be matched to an order, inspected and handed to the person who can act. Keep the parcel, customer request and refund decision connected.",
  summary: "The warehouse has the box. Support cannot find the return. A clear receiving handoff keeps the customer from having to coordinate your teams.",
  searchTitle: "Return Parcels, Missing Return Numbers and the Refund Handoff",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/refund-request-missing-receipt-guest-order", "/company/blog/staff-refund-approval-authority"],
  sections: [
    { id: "before-the-box-arrives", title: "Ask questions the receiving team can use" },
    { id: "identify-the-arrival", title: "An unidentified parcel is still work the business owns" },
    { id: "finish-the-handoff", title: "Receiving, deciding and refunding are separate jobs" },
  ],
  sources: [
    { label: "Shopify: Return records and customer shipping instructions", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns" },
    { label: "Shopify: Receiving, processing and refunding return items", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns" },
    { label: "FTC: Collect only necessary information and limit access", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
    { label: "Trolleys: Follow the original payment and refund outcome", href: "/services/refunds" },
  ],
};
