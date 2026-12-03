import type { BlogArticle } from "./content";

export const dailyPaymentExceptionReviewArticle: BlogArticle = {
  path: "/company/blog/daily-payment-exception-review",
  title: "The oldest ticket is not always the next payment to resolve",
  description: "A useful daily payment review follows unfinished obligations, approaching decisions and verified results. A quiet queue can still hide a customer waiting for an answer.",
  summary: "Keep payment exceptions visible after orders change or close. Prioritize the next consequence, preserve useful shift notes and confirm the result before closing the case.",
  searchTitle: "Daily Payment Exception Queues, Escalation and Shift Handoffs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-capture", "/company/blog/payment-issue-multiple-vendors"],
  sections: [
    { id: "unfinished-obligation", title: "Follow the unfinished obligation" },
    { id: "next-consequence", title: "Work backward from the next consequence" },
    { id: "handoff-evidence", title: "A new note should add evidence" },
    { id: "close-with-a-result", title: "Close with a result the customer can understand" },
  ],
  sources: [
    { label: "Cybersource: Unknown outcomes, status verification and recovery", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Stripe: Authorization deadlines and unused funds", href: "https://docs.stripe.com/payments/place-a-hold-on-a-payment-method" },
    { label: "Cybersource: Voids and remaining authorization holds", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-void.html" },
  ],
};
