import type { BlogArticle } from "./content";

/** Unpublished archive G0609, adapted around the customer waiting for a refund. */
export const cardRefundsArticle: BlogArticle = {
  path: "/company/blog/card-payment-refunds",
  title: "You issued the refund. Your customer is still waiting.",
  description: "A refund record and a credit on the customer’s statement can show different stages of the same return. Check the status before sending money again.",
  summary: "Your team sees a refund record. Your customer sees money still missing. What you do between those two views can preserve the relationship or make the problem worse.",
  searchTitle: "Card payment refunds: status, timing and tracing",
  relatedPaths: ["/company/blog/credit-notes", "/company/blog/what-is-a-chargeback"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "Stripe: Card refund destinations, reversals and processing", href: "https://docs.stripe.com/refunds" },
    { label: "Adyen: Refund confirmation and later failures", href: "https://docs.adyen.com/online-payments/refund/" },
    { label: "Cybersource: Checking status after a transaction timeout", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Stripe: Receipt delivery, settings and recipient addresses", href: "https://docs.stripe.com/receipts" },
    { label: "Stripe: Tracing a refund with bank reference numbers", href: "https://support.stripe.com/questions/how-to-trace-a-refund-using-reference-numbers" },
  ],
};
