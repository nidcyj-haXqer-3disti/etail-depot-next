import type { BlogArticle } from "./content";

export const shippingProgressArticle: BlogArticle = {
  path: "/company/blog/free-shipping-progress-message",
  title: "The free shipping bar is making a promise.",
  description: "A progress message can help a customer finish a basket. It can also promise a benefit the checkout has not established. The difference is what the message knows about the actual order.",
  summary: "Keep free shipping progress accurate when discounts, eligible products, delivery addresses and service choices change.",
  searchTitle: "Show Free Shipping Progress Without Misleading Shoppers",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/coupon-field-discounts-shipping-total",
    "/company/blog/free-shipping-threshold-margin",
  ],
  sections: [
    { id: "what-counts", title: "Count the purchase the offer actually covers" },
    { id: "what-is-known", title: "Separate progress from confirmed eligibility" },
    { id: "when-it-changes", title: "Explain the moment the promise changes" },
  ],
  sources: [
    { label: "WooCommerce: Minimum order rules before or after coupons", href: "https://woocommerce.com/document/free-shipping/" },
    { label: "Shopify: Testing shipping conditions and discounted totals", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting" },
    { label: "W3C: Making status messages available to assistive technology", href: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
  ],
};
