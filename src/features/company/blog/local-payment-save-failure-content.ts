import type { BlogArticle } from "./content";

export const localPaymentSaveFailureArticle: BlogArticle = {
  path: "/company/blog/gateway-approval-order-database-rollback",
  title: "The gateway approved it. Your store failed to save it.",
  description: "A failed order save does not undo a payment approval. Separate the store’s database result from the gateway operation before retrying, repairing or returning money.",
  summary: "A merchant can lose its local payment update while the gateway still holds a valid result. Recovery needs to reconnect the original purchase, not send the customer through checkout again.",
  searchTitle: "Gateway Approval After an Order Database Rollback",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-api-retries", "/company/blog/integrate-a-payment-gateway-into-a-website"],
  sections: [
    { id: "where-the-rollback-ends", title: "The rollback has a boundary" },
    { id: "repair-before-recollecting", title: "Repair the record before collecting again" },
    { id: "make-the-attempt-survive", title: "The attempted purchase needs to survive the failed save" },
    { id: "test-the-missing-record", title: "Ask to see this failure before launch" },
  ],
  sources: [
    { label: "PostgreSQL: Database transactions and rollback", href: "https://www.postgresql.org/docs/current/tutorial-transactions.html" },
    { label: "Cybersource: Original transaction recovery and lifecycle checks", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "AWS: Coordinating database updates and outgoing work", href: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" },
    { label: "OWASP: Verified payment results and duplicate fulfillment", href: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html" },
  ],
};
