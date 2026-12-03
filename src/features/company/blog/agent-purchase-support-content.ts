import type { BlogArticle } from "./content";

export const agentPurchaseSupportArticle: BlogArticle = {
  "path": "/company/blog/ai-shopping-receipts-customer-support",
  "title": "The assistant bought it. Where does the customer go for help?",
  "description": "An AI shopping purchase needs a receipt the buyer can recover and a merchant support route that can resolve the order. Test both after the original conversation is gone.",
  "summary": "The shopping conversation can end before the customer needs a delivery update, cancellation or return. Make the purchase usable without it.",
  "searchTitle": "AI Shopping Receipts and Customer Support After Purchase",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-receipt-email-customer-data",
    "/company/blog/ai-shopping-order-recovery"
  ],
  "sections": [
    {
      "id": "customer-record",
      "title": "Make the purchase recognizable outside the conversation"
    },
    {
      "id": "owns-the-answer",
      "title": "Let the customer reach someone who can change the outcome"
    },
    {
      "id": "current-order",
      "title": "The confirmation and the latest answer serve different purposes"
    }
  ],
  "sources": [
    {
      "label": "AP2: Checkout Receipts and Payment Receipts",
      "href": "https://ap2-protocol.org/ap2/specification/"
    },
    {
      "label": "UCP: Order information, merchant links and updates",
      "href": "https://ucp.dev/2026-08-25/specification/shopping/order/"
    }
  ]
};
