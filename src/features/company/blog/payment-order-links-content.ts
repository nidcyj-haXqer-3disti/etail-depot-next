import type { BlogArticle } from "./content";

export const paymentOrderLinksArticle: BlogArticle = {
  path: "/company/blog/payment-without-correct-order-reference",
  title: "The payment is real. Which order does it belong to?",
  description: "A missing or incorrect order link can leave a payment stranded, count it twice or send the wrong goods. Reconstruct the relationship before changing the money.",
  summary: "Trace an unmatched payment to the actual purchase. Distinguish duplicate records from duplicate collections and preserve the evidence behind any correction.",
  searchTitle: "Payments Without Order Numbers and Incorrect Payment References",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-api-retries", "/company/blog/transaction-details-reports"],
  sections: [
    { id: "keep-the-unmatched-payment", title: "A missing order number does not erase the payment" },
    { id: "prove-the-relationship", title: "A matching amount is only a clue" },
    { id: "count-the-actual-operations", title: "Two records can mean very different problems" },
    { id: "leave-a-repairable-history", title: "The repair needs its own history" },
  ],
  sources: [
    { label: "Cybersource: Merchant references, request identifiers and search fields", href: "https://developer.cybersource.com/docs/cybs/en-us/txn-search/developer/all/rest/txn-search/txn-search-intro/txn-filtering.html" },
    { label: "Cybersource: Verifying uncertain transactions and confirmed duplicates", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Cybersource: Refunds linked to the original capture", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-credit.html" },
  ],
};
