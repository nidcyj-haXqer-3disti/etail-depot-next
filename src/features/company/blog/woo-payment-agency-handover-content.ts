import type { BlogArticle } from "./content";

export const wooPaymentAgencyHandoverArticle: BlogArticle = {
  path: "/company/blog/woocommerce-payment-agency-handover",
  title: "The new agency needs to reproduce your WooCommerce checkout",
  description: "A useful payment maintenance handover preserves the working software combination, custom source, acceptance evidence and ownership of unfinished customer obligations.",
  summary: "Give the incoming agency a store it can explain and maintain. Keep the installed configuration separate from demonstrated compatibility, and make unresolved work part of the handover.",
  searchTitle: "WooCommerce Payment Agency Handover and Compatibility Records",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-php-template-plugin-updates", "/company/blog/retire-payment-credentials-after-migration"],
  sections: [
    { id: "record-the-store", title: "Record the store that exists today" },
    { id: "reproduce-the-custom-work", title: "Make the custom work maintainable" },
    { id: "prove-the-handover", title: "Let the incoming agency demonstrate ownership" },
    { id: "unfinished-work", title: "Transfer the work still owed to customers" },
  ],
  sources: [
    { label: "WooCommerce: The System Status report", href: "https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/" },
    { label: "WooCommerce: Custom code and delivered assets", href: "https://developer.woocommerce.com/docs/getting-started/version-control-deployment/" },
    { label: "WooCommerce: Preparing and verifying updates", href: "https://woocommerce.com/document/how-to-update-woocommerce/" },
    { label: "Cybersource: WooCommerce account environment and capture settings", href: "https://developer.cybersource.com/docs/cybs/en-us/isv-plugins/admin/all/na/isv-plugin-o/built-by-us/wc-introduction/wc-configuration/wc-minimum-configuration.html" },
  ],
};
