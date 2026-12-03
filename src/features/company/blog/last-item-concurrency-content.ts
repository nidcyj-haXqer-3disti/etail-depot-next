import type { BlogArticle } from "./content";

export const lastItemConcurrencyArticle: BlogArticle = {
  path: "/company/blog/last-item-simultaneous-checkout-payments",
  title: "The card was approved. The last item was already gone.",
  description: "Two customers can receive payment approvals while competing for one item. Agree how stock is reserved, when the order becomes a promise and what happens to a late result.",
  summary: "Duplicate payment controls protect one purchase from repetition. They do not decide which of two genuine purchases gets the remaining stock.",
  searchTitle: "Last Item Checkout: Stock Reservations and Simultaneous Payments",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-approval-after-checkout-cancellation", "/company/blog/gateway-approval-order-database-rollback"],
  sections: [
    { id: "availability-is-not-allocation", title: "Seeing availability is not securing the item" },
    { id: "two-valid-purchases", title: "Two valid purchases are not a duplicate request" },
    { id: "reservation-ends", title: "A reservation can expire while a payment continues" },
    { id: "rehearse-the-last-item", title: "Rehearse the purchase you cannot fulfill twice" },
  ],
  sources: [
    { label: "OWASP: Concurrent operations and business rules", href: "https://cheatsheetseries.owasp.org/cheatsheets/Business_Logic_Security_Cheat_Sheet.html" },
    { label: "PostgreSQL: Concurrent updates and transaction locks", href: "https://www.postgresql.org/docs/current/explicit-locking.html" },
    { label: "Cybersource: Authorization and available credit", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-auth.html" },
    { label: "Cybersource: Authorization and capture are separate operations", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html" },
    { label: "Cybersource: Uncertain payment results and recovery", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
