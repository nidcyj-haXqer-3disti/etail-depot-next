import type { BlogArticle } from "./content";

export const orderMinimumMarginArticle: BlogArticle = {
  "path": "/company/blog/order-minimum-small-basket-profitability",
  "title": "The order minimum changed who could buy",
  "description": "A larger average order can hide the customers who stopped buying. Judge a storewide minimum by the contribution and repeat business that remain.",
  "summary": "Assess storewide order minimums using lost orders, contribution, fulfillment capacity and customers who postpone purchases.",
  "searchTitle": "Order Minimums and Small Basket Profitability",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/how-smaller-orders-change-processing-costs",
    "/company/blog/free-shipping-threshold-margin"
  ],
  "sections": [
    {
      "id": "minimum-purpose",
      "title": "Identify the cost the minimum should solve"
    },
    {
      "id": "missing-orders",
      "title": "Give the missing orders a place in the comparison"
    },
    {
      "id": "rule-design",
      "title": "Make the rule fit the way people buy"
    }
  ],
  "sources": [
    {
      "label": "Shopify: Cart and checkout validation",
      "href": "https://shopify.dev/docs/apps/build/checkout/cart-checkout-validation"
    }
  ]
};
