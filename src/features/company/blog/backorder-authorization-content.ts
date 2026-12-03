import type { BlogArticle } from "./content";

export const backorderAuthorizationArticle: BlogArticle = {
  path: "/company/blog/backorders-card-authorization-expiry",
  title: "The backorder moved. The card approval did not.",
  description: "A delayed shipment can outlast its card authorization. Decide how the customer’s order will be paid before the original approval expires.",
  summary: "Changing a delivery date does not extend a card approval. Backorders need a payment decision as well as a new fulfillment promise.",
  searchTitle: "Backorders and Card Authorization Expiry: When Shipping Slips",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-authorization", "/company/blog/payment-capture"],
  sections: [
    { id: "two-deadlines", title: "The revised shipping date is only half the decision" },
    { id: "new-authorization", title: "A new approval needs more than a date change" },
    { id: "before-the-closure", title: "Resolve the weekend before it starts" },
  ],
  sources: [
    { label: "Cybersource: Authorization validity and retained transaction records", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-auth.html" },
    { label: "Shopify: Capture settings and authorization periods", href: "https://help.shopify.com/en/manual/payments/payment-authorization" },
    { label: "FTC: Shipment promises and customer consent to delays", href: "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule" },
  ],
};
