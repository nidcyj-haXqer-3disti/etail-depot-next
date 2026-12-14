import type { BlogArticle } from "./content";

export const wooUpdateRecoveryArticle: BlogArticle = {
  path: "/company/blog/woocommerce-plugin-payment-settings-recovery",
  title: "A plugin rollback does not rewind your WooCommerce store",
  description: "After a failed update, identify the installed code, database changes and effective gateway settings before choosing a supported recovery route.",
  summary: "Restoring plugin files, restoring settings and restoring a database are different actions. Establish what each would change while preserving current orders and payment activity.",
  searchTitle: "WooCommerce Plugin Rollback, Database Changes and Payment Settings",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-staging-live-payment-settings", "/company/blog/woocommerce-hpos-payment-order-history"],
  sections: [
    { id: "establish-the-failed-change", title: "Find what the update actually changed" },
    { id: "recover-the-settings", title: "Recover the intended payment configuration" },
    { id: "code-and-data-together", title: "Choose recovery that fits the database" },
    { id: "prove-the-recovered-store", title: "Prove the recovered arrangement" },
  ],
  sources: [
    { label: "WooCommerce: Updating files, database and the installed store", href: "https://woocommerce.com/document/how-to-update-woocommerce/" },
    { label: "WooCommerce: Reverting versions and matching database state", href: "https://woocommerce.com/document/installing-uninstalling-woocommerce/" },
    { label: "Cybersource: WooCommerce environment, credentials and collection settings", href: "https://developer.cybersource.com/docs/cybs/en-us/isv-plugins/admin/all/na/isv-plugin-o/built-by-us/wc-introduction/wc-configuration/wc-minimum-configuration.html" },
  ],
};
