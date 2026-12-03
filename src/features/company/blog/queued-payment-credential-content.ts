import type { BlogArticle } from "./content";

export const queuedPaymentCredentialArticle: BlogArticle = {
  path: "/company/blog/payment-token-expiry-queued-work",
  title: "The payment credential can expire while your store is waiting",
  description: "A temporary payment credential has a different lifetime from the order. Review delayed processing, the selected Unified Checkout flow and recovery without losing the original payment attempt.",
  summary: "A credential received promptly can become unusable before a worker reaches it. Preserve lasting order evidence while respecting the selected provider flow’s validity and handling rules.",
  searchTitle: "Payment Token Expiry in Queues and Delayed Checkout Processing",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-session-expiry-recovery", "/company/blog/credit-card-vaulting"],
  sections: [
    { id: "what-the-token-proves", title: "Establish what the returned token represents" },
    { id: "waiting-consumes-validity", title: "Waiting uses the credential’s remaining life" },
    { id: "keep-the-right-record", title: "Preserve the purchase without turning the token into a receipt" },
    { id: "test-the-delayed-purchase", title: "Review the delayed purchase before accepting the design" },
  ],
  sources: [
    { label: "Visa Acceptance: Unified Checkout transient credentials and completed results", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/transient-tokens/transient-tokens/" },
    { label: "Visa Acceptance: Signature, issuer and expiry verification", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/transient-tokens/token-verification/" },
    { label: "Cybersource: Investigating the original payment outcome", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
