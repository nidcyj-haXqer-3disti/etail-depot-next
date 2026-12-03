import type { BlogArticle } from "./content";

export const orderReviewDetailsArticle: BlogArticle = {
  "path": "/company/blog/order-summary-variants-personalization",
  "title": "A tidy order summary can conceal the wrong order.",
  "description": "The correct total cannot tell a buyer whether the size, color or engraving is right. Use the order summary to make the actual purchase recognizable and correctable.",
  "summary": "Choose cart images, variant details and personalization text that help customers catch expensive mistakes before the order is made.",
  "searchTitle": "Checkout Order Summaries: Show Variants and Personalization",
  "relatedPaths": [
    "/company/blog/product-page-wallet-checkout-cart",
    "/company/blog/checkout-text-zoom"
  ],
  "sources": [
    {
      "label": "Shopify: Customization details carried with product choices",
      "href": "https://help.shopify.com/en/manual/products/variants/add-variants"
    },
    {
      "label": "Shopify: Cart properties and information hidden at checkout",
      "href": "https://shopify.dev/docs/api/ajax/reference/cart"
    },
    {
      "label": "W3C: Error prevention for important submissions",
      "href": "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html"
    }
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "recognize-the-purchase",
      "title": "Show the decision the customer made"
    },
    {
      "id": "make-review-useful",
      "title": "A summary can be compact and still useful"
    }
  ]
};
