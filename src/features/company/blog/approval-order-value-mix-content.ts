import type { BlogArticle } from "./content";

export const approvalOrderValueMixArticle: BlogArticle = {
  "path": "/company/blog/order-value-mix-approval-rate",
  "title": "A lower approval rate can hide a better result in every group",
  "description": "When larger orders become a bigger share of sales, the overall approval rate can fall even while each order value group improves. Read the mix before changing checkout.",
  "summary": "An original worked comparison separates changing order values from approval performance, then asks what the merchant can reasonably conclude.",
  "searchTitle": "Order Value Mix and Card Authorization Rates",
  "relatedPaths": [
    "/company/blog/payment-analytics",
    "/company/blog/checkout-experiment-enough-orders"
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "different-business",
      "title": "The chart may be describing a different business"
    },
    {
      "id": "hold-the-mix",
      "title": "Ask what would happen with the same mix"
    },
    {
      "id": "choose-the-response",
      "title": "Choose a response the evidence can support"
    }
  ],
  "sources": [
    {
      "label": "Adyen: Authorization amounts and payment reporting fields",
      "href": "https://docs.adyen.com/reporting/received-payment-details-report"
    },
    {
      "label": "Stripe: Authorization rate definitions and excluded attempts",
      "href": "https://docs.stripe.com/payments/analytics/acceptance"
    }
  ]
};
