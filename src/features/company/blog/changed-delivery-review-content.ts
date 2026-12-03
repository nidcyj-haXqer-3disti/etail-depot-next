import type { BlogArticle } from "./content";

export const changedDeliveryReviewArticle: BlogArticle = {
  path: "/company/blog/shipping-address-change-after-order-review",
  title: "The order was checked. Then the destination changed.",
  description: "A new shipping address, forwarder or buyer-arranged courier changes the order your team reviewed. Verify the instruction and the actual handover without treating every change as fraud.",
  summary: "An address edit can carry an earlier approval into a different delivery. Keep the customer request, release decision and actual parcel together.",
  searchTitle: "Shipping Address Changes After Fraud Review",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/billing-address", "/company/blog/goods-not-received-chargeback-evidence"],
  sections: [
    { id: "what-was-approved", title: "Keep the old instruction long enough to understand the new one" },
    { id: "who-receives-the-goods", title: "A receiving address is not necessarily a customer" },
    { id: "change-the-parcel-too", title: "Changing the order does not redirect the parcel" },
  ],
  sources: [
    { label: "New York Attorney General: Customer service changes and account takeover", href: "https://ag.ny.gov/publications/business-guide-credential-stuffing-attacks" },
    { label: "Shopify: Interpreting shipping details and purchase patterns", href: "https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud" },
    { label: "UPS: Requesting changes to an eligible shipment before delivery", href: "https://www.ups.com/us/en/support/tracking-support/change-delivery-options/delivery-intercept" },
    { label: "FedEx: Tracking information and delivery redirection fraud", href: "https://www.fedex.com/en-us/shipping/fedex-authorized-ship-center/shipsource/avoid-three-common-scams.html" },
  ],
};
