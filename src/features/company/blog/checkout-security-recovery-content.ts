import type { BlogArticle } from "./content";

export const checkoutSecurityRecoveryArticle: BlogArticle = {
  path: "/company/blog/checkout-security-notice-reopening",
  title: "Reopening checkout needs more than a working Pay button",
  description: "A checkout outage, a vendor security notice and a suspected compromise require different decisions. Establish what needs repair, when to pause payments and what must be verified before reopening.",
  summary: "The patch can be installed before the merchant knows whether the store is ready. Give the reopening decision evidence about security, customer payments and the work still unresolved.",
  searchTitle: "Checkout Security Notices, Payment Pauses and Safe Reopening",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-php-template-plugin-updates", "/company/blog/payment-gateway-testing"],
  sections: [
    { id: "understand-the-warning", title: "Establish what happened before naming it" },
    { id: "contain-the-concern", title: "A payment pause needs to stop the affected flow" },
    { id: "reopen-with-evidence", title: "Give reopening two kinds of evidence" },
  ],
  sources: [
    { label: "WooCommerce: Security updates, release checks and maintenance", href: "https://woocommerce.com/document/how-to-update-woocommerce/" },
    { label: "FTC: Breach response, evidence and accurate communication", href: "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business" },
    { label: "NIST: Incident recovery and verification before restoration", href: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf" },
    { label: "Visa: Suspected payment compromise and evidence preservation", href: "https://www.visa.com/vcom-assets/content/dam/VCOM/download/merchants/cisp-what-to-do-if-compromised.pdf" },
    { label: "Trolleys: Website responsibilities and incident reporting", href: "/company/legal/security-policy" },
  ],
};
