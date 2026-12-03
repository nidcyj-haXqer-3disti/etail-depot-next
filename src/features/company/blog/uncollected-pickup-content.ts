import type { BlogArticle } from "./content";

export const uncollectedPickupArticle: BlogArticle = {
  "path": "/company/blog/uncollected-pickup-orders",
  "title": "The pickup order nobody collected",
  "description": "An uncollected order needs a customer decision, a stock decision and a payment decision. Closing the pickup task does not automatically settle the money.",
  "summary": "Resolve uncollected pickup orders without confusing readiness, customer receipt, an authorization hold and a completed charge.",
  "searchTitle": "Uncollected Pickup Orders: Payment, Cancellation and Customer Communication",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/store-pickup-shipping-costs",
    "/company/blog/wallet-checkout-store-pickup"
  ],
  "sections": [
    {
      "id": "ready-is-not-received",
      "title": "The customer was invited to collect. They did not collect."
    },
    {
      "id": "the-payment-still-needs-a-decision",
      "title": "Look at the payment before closing the order"
    },
    {
      "id": "return-the-goods-not-the-confusion",
      "title": "Return the goods to stock with the order resolved"
    }
  ],
  "sources": [
    {
      "label": "Shopify: Pickup readiness and collection records",
      "href": "https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store"
    },
    {
      "label": "Shopify: Cancellation and refund options",
      "href": "https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders"
    },
    {
      "label": "Visa: Merchandise and services not received evidence",
      "href": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf"
    }
  ]
};
