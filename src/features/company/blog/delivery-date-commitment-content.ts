import type { BlogArticle } from "./content";

export const deliveryDateCommitmentArticle: BlogArticle = {
  "path": "/company/blog/checkout-delivery-date-selection",
  "title": "A delivery date is a commitment, not a calendar field.",
  "description": "Letting customers choose a day can make checkout more useful. It also creates a promise that stock, preparation and delivery capacity must be able to keep.",
  "summary": "Distinguish a requested delivery date from an estimate or a booked slot, then make the checkout and fulfillment record agree.",
  "searchTitle": "Delivery Date Selection at Checkout: Estimates, Requests and Booked Slots",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/write-delivery-promise",
    "/company/blog/mixed-cart-shipping-costs"
  ],
  "sections": [
    {
      "id": "what-the-date-means",
      "title": "Decide what choosing a date actually does"
    },
    {
      "id": "capacity",
      "title": "Let the operation define the available choices"
    },
    {
      "id": "same-date",
      "title": "Keep one meaning from selection to confirmation"
    }
  ],
  "sources": [
    {
      "label": "Shopify: Fulfillment and transit inputs for estimated delivery dates",
      "href": "https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/manual-delivery-dates"
    },
    {
      "label": "W3C: Date picker interaction and accessibility example",
      "href": "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/"
    }
  ]
};
