import type { BlogArticle } from "./content";

export const latePaymentOrderDecisionArticle: BlogArticle = {
  path: "/company/blog/payment-approval-after-checkout-cancellation",
  title: "The payment arrived after the sale had changed",
  description: "A late payment result can meet a canceled checkout or released stock. Establish the payment outcome, then decide whether the original order can still proceed.",
  summary: "An approval arriving late does not restore stock or undo a customer’s cancellation. Keep the payment result and the decision about the sale connected.",
  searchTitle: "Payment Approval After Checkout Cancellation or Stock Release",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/order-cancellation-capture-confirmation", "/company/blog/consuming-webhooks"],
  sections: [
    { id: "what-arrived-late", title: "Find out what actually arrived late" },
    { id: "the-order-changed", title: "Approval cannot restore the original promise" },
    { id: "finish-both-decisions", title: "Resolve the money and the order together" },
  ],
  sources: [
    { label: "Cybersource: Uncertain payment results and status verification", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Cybersource: Capture and the authorization reference", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html" },
    { label: "Cybersource: Void eligibility and unused authorization holds", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-void.html" },
  ],
};
