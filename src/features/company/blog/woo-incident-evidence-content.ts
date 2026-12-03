import type { BlogArticle } from "./content";

export const wooIncidentEvidenceArticle: BlogArticle = {
  path: "/company/blog/woocommerce-payment-error-logs",
  title: "A checkout error is a question, not a verdict on your gateway",
  description: "Use WooCommerce logs to identify the failed purchase, choose useful temporary logging and investigate hosting limits before replacing a payment plugin.",
  summary: "A useful incident record changes the next decision. Connect the customer’s interruption with the relevant request, resource evidence and verified payment result.",
  searchTitle: "WooCommerce Payment Error Logs, Debugging and Hosting Limits",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-checkout-cart-session-problems", "/company/blog/payment-gateway-testing"],
  sections: [
    { id: "keep-the-failed-purchase", title: "Keep the purchase attached to the error" },
    { id: "choose-the-evidence", title: "Choose what the next attempt needs to reveal" },
    { id: "prove-the-resource-limit", title: "Ask the host to identify the exhausted resource" },
    { id: "finish-the-investigation", title: "A repair must explain the affected orders" },
  ],
  sources: [
    { label: "WooCommerce: Logs, thresholds and retention", href: "https://developer.woocommerce.com/docs/best-practices/data-management/logging/" },
    { label: "Cybersource: WooCommerce debug mode", href: "https://developer.cybersource.com/docs/cybs/en-us/isv-plugins/admin/all/na/isv-plugin-o/built-by-us/wc-introduction/wc-configuration/wc-additional-options.html" },
    { label: "WooCommerce: Failed requests, server evidence and safe diagnostics", href: "https://woocommerce.com/document/endless-loadingspinner-on-the-checkout-page/" },
    { label: "WooCommerce: Verifying WordPress and PHP memory limits", href: "https://woocommerce.com/document/increasing-the-wordpress-memory-limit/" },
  ],
};
