import type { BlogArticle } from "./content";

export const shopifyPaymentAppUpdateArticle: BlogArticle = {
  path: "/company/blog/shopify-payment-app-update-merchant-action",
  title: "A payment app update can need a merchant decision",
  description: "When Shopify requires a payment provider reconnect, the merchant owns the account decision and the purchase review. A completed installation does not prove every downstream handoff.",
  summary: "Separate ordinary app maintenance from a notice requiring merchant action, then review the account connection, order references and supported customer routes.",
  searchTitle: "Shopify Payment App Updates and Required Merchant Reconnection",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-gateway-testing", "/company/blog/shopify-theme-checkout-handoff"],
  sections: [
    { id: "what-the-notice-requests", title: "Read the action the notice actually requests" },
    { id: "merchant-account-decision", title: "Keep the account decision with its owner" },
    { id: "what-the-store-receives", title: "The new connection must still explain the sale" },
    { id: "finish-the-change", title: "Finish with the purchase and its later obligations" },
  ],
  sources: [
    { label: "Shopify: Required third party payment provider updates", href: "https://help.shopify.com/en/manual/payments/third-party-providers/updating-third-party-providers" },
    { label: "Shopify: App maintenance and developer responsibilities", href: "https://help.shopify.com/en/manual/apps/about-apps" },
    { label: "Cybersource: Shopify connection and merchant onboarding", href: "https://developer.cybersource.com/technology-partners/Shopify_Managed.html" },
    { label: "Cybersource: Shopify migration and payment references", href: "https://support.visaacceptance.com/knowledgebase/Knowledgearticle/?code=KA-04247" },
  ],
};
