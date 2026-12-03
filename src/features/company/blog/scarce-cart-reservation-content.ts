import type { BlogArticle } from "./content";

export const scarceCartReservationArticle: BlogArticle = {
  "path": "/company/blog/scarce-stock-cart-reservations",
  "title": "One item left. Two customers are still paying.",
  "description": "A cart can show an item without reserving it. The merchant needs a clear rule for when stock is held, when it becomes available again and what happens if payment is still unresolved.",
  "summary": "Choose a stock reservation policy around the actual checkout and payment flow, including competing orders and late results.",
  "searchTitle": "Cart Stock Reservations: Hold Times, Sellouts and Payment Results",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/checkout-session-expiry-recovery",
    "/company/blog/payment-confirmation-pages"
  ],
  "sections": [
    {
      "id": "when-it-belongs",
      "title": "Decide when the item belongs to an order"
    },
    {
      "id": "hold-length",
      "title": "The longest hold is not necessarily the fairest one"
    },
    {
      "id": "last-item",
      "title": "Follow the last item through the payment result"
    }
  ],
  "sources": [
    {
      "label": "Shopify: Inventory checks and holds during checkout",
      "href": "https://help.shopify.com/en/manual/checkout-settings/"
    },
    {
      "label": "WooCommerce: Order status, pending payment and stock holds",
      "href": "https://woocommerce.com/document/managing-orders/order-statuses/"
    },
    {
      "label": "W3C: Time limits and opportunities to extend them",
      "href": "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html"
    }
  ]
};
