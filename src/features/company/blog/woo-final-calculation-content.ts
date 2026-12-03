import type { BlogArticle } from "./content";

export const wooFinalCalculationArticle: BlogArticle = {
  path: "/company/blog/woocommerce-tax-coupon-shipping-payment-total",
  title: "The WooCommerce total must settle before the customer pays",
  description: "Tax rounding, coupons and shipping changes can produce different totals for legitimate reasons. Establish the final order calculation and make the supported payment attempt agree with it.",
  summary: "A merchant needs to explain the amount the customer accepts. Separate WooCommerce calculation settings from display precision and from a payment session that still represents an earlier cart.",
  searchTitle: "WooCommerce Tax Rounding, Coupon Recalculation and Payment Totals",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/invalid-payment-amount-checkout", "/company/blog/woocommerce-checkout-cart-session-problems"],
  sections: [
    { id: "define-the-price", title: "Know which price the store is calculating" },
    { id: "explain-the-cent", title: "A rounding setting is not a universal repair" },
    { id: "follow-the-recalculation", title: "A coupon can change more than the discount line" },
    { id: "accept-the-current-purchase", title: "The payment must represent the current purchase" },
  ],
  sources: [
    { label: "WooCommerce: Tax settings and rounding distinctions", href: "https://woocommerce.com/document/setting-up-taxes-in-woocommerce/" },
    { label: "WooCommerce: Core coupon calculations", href: "https://woocommerce.com/document/coupon-management/" },
    { label: "WooCommerce: Current cart, coupons and shipping data", href: "https://developer.woocommerce.com/docs/apis/store-api/resources-endpoints/cart/" },
  ],
};
