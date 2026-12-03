import type { BlogArticle } from "./content";

export const accidentalRefundArticle: BlogArticle = {
  path: "/company/blog/refund-wrong-transaction-correction",
  title: "A refund mistake is not fixed by another charge",
  description: "A refund against the wrong transaction leaves the original customer waiting and another payment changed. Establish what happened before attempting a correction or collecting again.",
  summary: "The amount was right. The transaction was not. Separate the accidental credit from the refund still owed, and resist the shortcut that turns one mistake into another.",
  searchTitle: "Refund to the Wrong Transaction: Merchant Correction and Follow Up",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-payment-refunds", "/company/blog/partial-refunds"],
  sections: [
    { id: "establish-the-actual-refund", title: "Find the payment that actually changed" },
    { id: "check-the-correction", title: "An undo button is not a universal feature" },
    { id: "keep-both-customers-visible", title: "The original customer is still waiting" },
  ],
  sources: [
    { label: "Cybersource: Voiding a capture or credit before processor submission", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-void.html" },
    { label: "Shopify: Refund cancellation limits in Shopify admin", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders" },
    { label: "Cybersource: Unknown results and recovery confirmation", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Trolleys: Original payment, eligible action and refund result", href: "/services/refunds" },
  ],
};
