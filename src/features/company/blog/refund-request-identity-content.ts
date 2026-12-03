import type { BlogArticle } from "./content";

export const refundRequestIdentityArticle: BlogArticle = {
  "path": "/company/blog/refund-request-missing-receipt-guest-order",
  "title": "The customer lost the receipt. You still need to find the right sale.",
  "description": "Find a missing-receipt or guest order before refunding it. Match the sale, clarify who is making the request and ask only for the information needed.",
  "summary": "A name and a familiar amount can point to the wrong order. Help the customer recover the purchase without exposing someone else’s details or sending money twice.",
  "searchTitle": "Refund Requests Without a Receipt: Guest Orders and Different Requesters",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/card-payment-refunds",
    "/company/blog/refund-abuse"
  ],
  "sections": [
    {
      "id": "find-the-sale",
      "title": "Start with the purchase the customer remembers"
    },
    {
      "id": "identify-the-request",
      "title": "The person holding the item may not be the person who paid"
    },
    {
      "id": "ask-for-less",
      "title": "A careful search does not need a dossier"
    }
  ],
  "sources": [
    {
      "label": "Shopify: Order search, contact details and payment history",
      "href": "https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details"
    },
    {
      "label": "FTC: Collect and retain only necessary personal information",
      "href": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"
    },
    {
      "label": "PCI SSC: Cardholder data received through an unintended channel",
      "href": "https://www.pcisecuritystandards.org/faqs/what-should-a-merchant-do-if-cardholder-data-is-accidentally-received-via-an-unintended-channel/"
    },
    {
      "label": "Trolleys: Match the request to the original payment",
      "href": "/services/refunds"
    }
  ]
};
