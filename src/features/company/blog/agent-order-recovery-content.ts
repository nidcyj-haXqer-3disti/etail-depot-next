import type { BlogArticle } from "./content";

export const agentOrderRecoveryArticle: BlogArticle = {
  "path": "/company/blog/ai-shopping-order-recovery",
  "title": "The assistant tried again. Did it place another order?",
  "description": "An AI shopping handoff can leave the customer and assistant retrying the same purchase. Keep order recovery, changed stock and the trial tied to what the merchant actually accepted.",
  "summary": "One intended purchase can cross several screens and services. Follow the interruptions before widening an AI shopping trial.",
  "searchTitle": "AI Shopping Order Recovery: Retries, Stock and Human Handoffs",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-api-retries",
    "/company/blog/ai-shopping-receipts-customer-support"
  ],
  "sections": [
    {
      "id": "one-purchase",
      "title": "A handoff should preserve the purchase in progress"
    },
    {
      "id": "lost-answer",
      "title": "A missing answer is still an unfinished investigation"
    },
    {
      "id": "changed-stock",
      "title": "Recovery must use the stock and choices that exist now"
    },
    {
      "id": "trial-the-interruption",
      "title": "Choose a trial that makes the interruptions visible"
    }
  ],
  "sources": [
    {
      "label": "UCP: Checkout recovery and buyer handoff",
      "href": "https://ucp.dev/2026-08-25/specification/shopping/checkout/"
    }
  ]
};
