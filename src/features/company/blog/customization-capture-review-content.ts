import type { BlogArticle } from "./content";

export const customizationCaptureReviewArticle: BlogArticle = {
  path: "/company/blog/custom-orders-automatic-payment-capture",
  title: "When your checkout gets ahead of the workshop",
  description: "A card approval cannot establish that a custom order can be made. Align payment capture with the specification, customer promise and review your business actually needs.",
  summary: "Personalized orders can be paid before anyone reviews the file or specification. Decide what the payment commits the business to, then make the capture policy fit.",
  searchTitle: "Custom Orders and Automatic Payment Capture",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/custom-order-lead-times-payment-review", "/company/blog/order-summary-variants-personalization"],
  sections: [
    { id: "what-was-accepted", title: "What did the customer just buy?" },
    { id: "make-review-consequential", title: "A review needs to change what can happen" },
    { id: "test-the-unmakeable-order", title: "Test an order the workshop cannot accept" },
  ],
  sources: [
    { label: "Shopify: Automatic and manual payment capture", href: "https://help.shopify.com/en/manual/payments/payment-authorization" },
    { label: "Etail Depot: Approved activities and delivery arrangements", href: "/company/legal/acceptable-use" },
    { label: "Etail Depot: Verified payment states and fulfillment policy", href: "/developers/api-reference#payment-status" },
  ],
};
