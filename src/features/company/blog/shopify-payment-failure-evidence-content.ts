import type { BlogArticle } from "./content";

export const shopifyPaymentFailureEvidenceArticle: BlogArticle = {
  path: "/company/blog/shopify-payment-timeline-failure-evidence",
  title: "A Shopify payment problem needs one traceable story",
  description: "A checkout error can involve the storefront, a payment app or the provider. Connect the Shopify timeline to the actual payment before deciding where the failure began.",
  summary: "Find the relevant checkout or order, follow its payment reference and separate what the customer saw from what the payment service recorded.",
  searchTitle: "Shopify Order Timeline and Payment Provider Failure Investigation",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/shopify-fulfillment-payment-trigger-conflict", "/company/blog/payment-without-correct-order-reference"],
  sections: [
    { id: "find-the-purchase", title: "Start where the purchase stopped" },
    { id: "shared-reference", title: "Give both systems the same reference" },
    { id: "separate-the-events", title: "The visible error is one event in the story" },
    { id: "question-with-evidence", title: "Send the next team a question it can answer" },
  ],
  sources: [
    { label: "Shopify: Payment events in order timelines", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details" },
    { label: "Shopify: Investigating checkout payment problems", href: "https://help.shopify.com/en/manual/checkout-settings/troubleshooting-checkout-payments" },
    { label: "Cybersource: Shopify payment identifiers and integration behavior", href: "https://support.visaacceptance.com/knowledgebase/Knowledgearticle/?code=KA-04247" },
    { label: "Cybersource: Resolving unknown payment outcomes", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
