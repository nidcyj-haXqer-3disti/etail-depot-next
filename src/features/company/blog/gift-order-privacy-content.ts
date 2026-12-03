import type { BlogArticle } from "./content";

export const giftOrderPrivacyArticle: BlogArticle = {
  "path": "/company/blog/gift-orders-buyer-recipient-details",
  "title": "The person paying is not always the person opening the box.",
  "description": "A gift order needs the right billing details, delivery contact and message recipient. Keep the buyer’s receipt and the recipient’s parcel distinct throughout the purchase.",
  "summary": "A gift checkbox is a promise about the whole order. Follow the buyer’s information, price and recipient details through checkout, messages and fulfillment.",
  "searchTitle": "Gift Orders: Separate Buyer, Billing and Recipient Details",
  "relatedPaths": [
    "/company/blog/billing-address",
    "/company/blog/gift-wrap-pricing-fulfillment-labor"
  ],
  "sources": [
    {
      "label": "Stripe: Billing address verification against the cardholder record",
      "href": "https://docs.stripe.com/disputes/prevention/verification"
    },
    {
      "label": "Shopify: Order documents and packing slips",
      "href": "https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents"
    },
    {
      "label": "Shopify: Separate customer, billing and shipping variables",
      "href": "https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference"
    }
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "different-people",
      "title": "Let each detail keep its purpose"
    },
    {
      "id": "price-travels",
      "title": "Follow the price beyond the packing slip"
    },
    {
      "id": "after-delivery",
      "title": "Decide how the recipient gets help"
    }
  ]
};
