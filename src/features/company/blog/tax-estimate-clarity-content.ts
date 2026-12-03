import type { BlogArticle } from "./content";

export const taxEstimateClarityArticle: BlogArticle = {
  "path": "/company/blog/tax-estimates-before-delivery-address",
  "title": "The tax changed. The customer thought the price had changed.",
  "description": "An early tax estimate and the amount approved for payment serve different purposes. Make missing information, recalculation and the final payment decision clear.",
  "summary": "Show what a checkout tax estimate knows, what it still needs and when the customer is approving the actual amount. Unknown tax should not look like a zero charge.",
  "searchTitle": "Checkout Tax Estimates Before the Delivery Address",
  "relatedPaths": [
    "/company/blog/checkout-button-pay-or-review",
    "/company/blog/processing-fees-on-shipping-and-tax"
  ],
  "sources": [
    {
      "label": "California CDTFA: Location information and sales tax rates",
      "href": "https://cdtfa.ca.gov/taxes-and-fees/know-your-rate.htm"
    },
    {
      "label": "Shopify: Tax inclusion and displayed prices",
      "href": "https://help.shopify.com/en/manual/taxes/tax-collection-impact-on-pricing"
    },
    {
      "label": "Google Pay: Estimated and final transaction totals",
      "href": "https://developers.google.com/pay/api/web/reference/request-objects#TransactionInfo"
    }
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "unknown-is-not-zero",
      "title": "An unknown amount is not a zero charge"
    },
    {
      "id": "show-the-change",
      "title": "Explain the change where the customer sees it"
    },
    {
      "id": "payment-commitment",
      "title": "The payment decision needs its own clear amount"
    }
  ]
};
