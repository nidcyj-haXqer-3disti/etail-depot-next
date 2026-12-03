import type { BlogArticle } from "./content";

export const shopifyPaymentButtonProvidersArticle: BlogArticle = {
  path: "/company/blog/shopify-payment-buttons-different-providers",
  title: "The buttons share a checkout. The payments may go elsewhere.",
  description: "Payment methods in one Shopify checkout can follow different provider routes. Identify the actual account and transaction before reconciling a sale or handling its return.",
  summary: "A familiar wallet logo does not identify every system behind the sale. Understand the supported arrangement and preserve the provider record for each purchase.",
  searchTitle: "Why Shopify Payment Buttons Can Use Different Providers",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/use-multiple-payment-gateways", "/company/blog/transaction-details-reports"],
  sections: [
    { id: "method-and-provider", title: "The customer chooses a method" },
    { id: "actual-payment-route", title: "The transaction identifies where it went" },
    { id: "one-store-several-records", title: "Give the store one usable view of several records" },
  ],
  sources: [
    { label: "Shopify: Using Shopify Payments with a direct third party provider", href: "https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider" },
    { label: "Cybersource: Shopify managed integration and wallet support", href: "https://developer.cybersource.com/technology-partners/Shopify_Managed.html" },
    { label: "Shopify: Payment events and gateway information", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details" },
    { label: "Cybersource: Refunds linked to the original capture", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-credit.html" },
  ],
};
