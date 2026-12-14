import type { BlogArticle } from "./content";

export const wooMaintenanceAccessArticle: BlogArticle = {
  path: "/company/blog/woocommerce-maintenance-payment-request-access",
  title: "Closing the WooCommerce storefront does not close every payment conversation",
  description: "Maintenance pages and hosting protections can intercept legitimate checkout and payment requests. Decide which work should continue, identify the actual block and preserve the integration’s access checks.",
  summary: "A store can stop taking new orders while earlier payments still need an outcome. Make maintenance access deliberate for shoppers, checkout requests and supported payment notifications.",
  searchTitle: "WooCommerce Maintenance Mode and Blocked Payment Requests",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-payment-callbacks-https-address-change", "/company/blog/woocommerce-existing-order-payment-page"],
  sections: [
    { id: "define-the-closure", title: "Decide which work the closure stops" },
    { id: "identify-the-request", title: "Find out what the blocked request needed" },
    { id: "preserve-the-checks", title: "A supported exception keeps the real checks" },
    { id: "account-for-the-gap", title: "Reopening the page does not finish earlier orders" },
  ],
  sources: [
    { label: "WooCommerce: PayPal Payments webhook access problems", href: "https://woocommerce.com/document/woocommerce-paypal-payments/troubleshooting/" },
    { label: "WooCommerce: Checkout requests and loading problems", href: "https://woocommerce.com/document/endless-loadingspinner-on-the-checkout-page/" },
    { label: "WooCommerce: Checkout API and required access tokens", href: "https://developer.woocommerce.com/docs/apis/store-api/resources-endpoints/checkout/" },
    { label: "Cloudflare: Challenge Page compatibility limits", href: "https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/" },
  ],
};
