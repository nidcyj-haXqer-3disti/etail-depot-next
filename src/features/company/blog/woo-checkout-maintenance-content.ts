import type { BlogArticle } from "./content";

export const wooCheckoutMaintenanceArticle: BlogArticle = {
  path: "/company/blog/woocommerce-php-template-plugin-updates",
  title: "The customized checkout belongs in your WooCommerce update budget",
  description: "A supported PHP version and a current payment plugin do not update every checkout customization. Decide who maintains the templates, plugins and purchase behavior your store depends on.",
  summary: "Treat an update as maintenance of the store you actually sell through. Preserve useful customizations, resolve specific plugin conflicts and accept the complete purchase before release.",
  searchTitle: "WooCommerce PHP Upgrades, Outdated Templates and Gateway Plugin Conflicts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-payment-checkout-compatibility", "/company/blog/woocommerce-staging-live-payment-settings"],
  sections: [
    { id: "support-the-combination", title: "Support belongs to a particular combination" },
    { id: "keep-the-purpose", title: "Preserve the reason for the customization" },
    { id: "identify-the-conflict", title: "Two payment plugins need defined jobs" },
    { id: "accept-the-store", title: "Accept the store you intend to run" },
  ],
  sources: [
    { label: "WooCommerce: Update ownership, security fixes and supported update channels", href: "https://woocommerce.com/document/how-to-update-woocommerce/" },
    { label: "WooCommerce: Updating PHP", href: "https://woocommerce.com/document/how-to-update-your-php-version/" },
    { label: "WooCommerce: Updating overridden templates", href: "https://developer.woocommerce.com/docs/theming/theme-development/fixing-outdated-woocommerce-templates" },
    { label: "WooCommerce: Theme and plugin conflict testing", href: "https://woocommerce.com/document/how-to-test-for-conflicts/" },
    { label: "WooCommerce: Visa Acceptance Solutions requirements and configuration", href: "https://woocommerce.com/document/visa-acceptance-solutions/" },
  ],
};
