import type { BlogArticle } from "./content";

export const wooCommerceStagingIsolationArticle: BlogArticle = {
  path: "/company/blog/woocommerce-staging-live-payment-settings",
  title: "A cloned WooCommerce store can still reach real customers",
  description: "A staging address does not isolate copied payment settings or connected services. Define what the clone may do before testing and preserve live orders when returning approved changes.",
  summary: "A useful store copy reproduces the purchase without repeating its real financial and customer effects. Check the actual payment, automation and deployment boundaries.",
  searchTitle: "Cloning WooCommerce Without Live Payment Settings and Customer Effects",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-gateway-testing", "/company/blog/choosing-an-ecommerce-shopping-cart-for-your-store"],
  sections: [
    { id: "what-the-copy-can-do", title: "Decide what the copy is allowed to do" },
    { id: "staging-safeguards", title: "A staging safeguard has a specific scope" },
    { id: "evidence-from-the-copy", title: "Keep the test useful after isolating it" },
    { id: "return-the-change", title: "Return the change without replacing today’s store" },
  ],
  sources: [
    { label: "WooCommerce: Staging connections during checkout troubleshooting", href: "https://woocommerce.com/document/endless-loadingspinner-on-the-checkout-page/" },
    { label: "Cybersource: WooCommerce environment and account settings", href: "https://developer.cybersource.com/docs/cybs/en-us/isv-plugins/admin/all/na/isv-plugin-o/built-by-us/wc-introduction/wc-configuration/wc-minimum-configuration.html" },
    { label: "WooCommerce Subscriptions: Staging detection and its limits", href: "https://woocommerce.com/document/subscriptions/subscriptions-handles-staging-sites/" },
    { label: "WordPress.com: Staging synchronization and current order data", href: "https://wordpress.com/support/how-to-create-a-staging-site/sync-staging-site/" },
  ],
};
