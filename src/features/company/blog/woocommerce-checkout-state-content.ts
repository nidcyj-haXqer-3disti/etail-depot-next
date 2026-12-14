import type { BlogArticle } from "./content";

export const wooCommerceCheckoutStateArticle: BlogArticle = {
  path: "/company/blog/woocommerce-checkout-cart-session-problems",
  title: "A fast WooCommerce checkout can still show the wrong cart",
  description: "A cached cart, a failed shipping refresh and missing payment fields need different investigations. Follow the customer’s current purchase before changing gateway settings.",
  summary: "Establish which cart and session WooCommerce is showing, whether the selected payment method remains eligible and whether its fields can actually load.",
  searchTitle: "WooCommerce Cached Carts, Payment Scripts and Session Problems",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-session-expiry-recovery", "/company/blog/woocommerce-tax-coupon-shipping-payment-total"],
  sections: [
    { id: "current-cart", title: "Follow the cart that belongs to this visit" },
    { id: "shipping-and-method", title: "A shipping change can change the available payment" },
    { id: "payment-fields", title: "An empty payment area needs a browser explanation" },
    { id: "repair-the-purchase", title: "Prove that the whole purchase now works" },
  ],
  sources: [
    { label: "WooCommerce: Caching and customer session data", href: "https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/" },
    { label: "WooCommerce: Checkout requests, scripts and loading problems", href: "https://woocommerce.com/document/endless-loadingspinner-on-the-checkout-page/" },
    { label: "WooCommerce: Shipping restrictions for cash on delivery", href: "https://woocommerce.com/document/cash-on-delivery/" },
    { label: "Cybersource: Resolving unknown payment outcomes", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
