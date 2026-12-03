import type { BlogArticle } from "./content";

export const saleAccountContinuityArticle: BlogArticle = {
  "path": "/company/blog/business-sale-merchant-account",
  "title": "The business sold. The payment account needs its own handoff.",
  "description": "A business sale can leave old orders, refunds and account access unresolved. Confirm the payment arrangement before handing over the storefront.",
  "summary": "The buyer may acquire the brand without automatically acquiring permission to use its payment account.",
  "searchTitle": "What Happens to a Merchant Account After a Business Sale?",
  "relatedPaths": [
    "/company/blog/payment-provider-separate-brands",
    "/company/blog/payment-accounts-company-reorganization"
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "what-is-being-bought",
      "title": "Buying the brand does not answer who now sells the product."
    },
    {
      "id": "orders-cross-the-date",
      "title": "The closing date divides ownership, not every customer obligation."
    }
  ],
  "sources": [
    { label: "PCI SSC: Evaluating changed payment systems and supporting providers", href: "https://www.pcisecuritystandards.org/faqs/1317/" },
    {
      "label": "Trolleys: Business information and approved account scope",
      "href": "/company/legal/merchant-services#approval"
    },
    {
      "label": "Trolleys: Assignment and continuing obligations",
      "href": "/company/legal/merchant-services#general"
    },
    {
      "label": "Trolleys: Refunds, reversals and disputes",
      "href": "/company/legal/merchant-services#refunds-disputes"
    },
    {
      "label": "Trolleys: Account access and secure instructions",
      "href": "/company/legal/security-policy#account-access"
    },
    {
      "label": "Trolleys: Payout destinations, reserves and release",
      "href": "/company/legal/payouts-and-reserves"
    }
  ]
};
