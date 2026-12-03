import type { BlogArticle } from "./content";

export const captureAfterShipmentArticle: BlogArticle = {
  "path": "/company/blog/capture-failure-after-shipment",
  "title": "A shipped order can still leave a payment unfinished",
  "description": "A shipped order with an uncertain capture needs investigation before another charge. Separate payment recovery from the warehouse handoff that let the parcel leave.",
  "summary": "Find the original capture result, coordinate a genuine collection failure and repair the order release decision.",
  "searchTitle": "Capture Failure After Shipment: Recover the Payment Without Charging Twice",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-capture",
    "/company/blog/payment-api-retries"
  ],
  "sections": [
    {
      "id": "find-the-original-result",
      "title": "An unanswered request is not an unpaid order"
    },
    {
      "id": "when-collection-really-failed",
      "title": "If collection failed, the shipment does not repair it"
    },
    {
      "id": "repair-the-handoff",
      "title": "Find the event that let the parcel leave"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: Capture timeouts and recovery",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html"
    },
    {
      "label": "Shopify: Cancellation consequences by order state",
      "href": "https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders"
    }
  ]
};
