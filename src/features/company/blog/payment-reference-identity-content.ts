import type { BlogArticle } from "./content";

export const paymentReferenceIdentityArticle: BlogArticle = {
  path: "/company/blog/payment-reference-order-attempt-account",
  title: "An order number is not the whole payment story",
  description: "Keep the customer’s order, individual payment attempts and provider references connected. Clear account and environment records make recovery possible when a store is restored or a payment is uncertain.",
  summary: "A familiar order number can conceal several attempts, stores or environments. The useful record preserves those distinctions through support, refunds and recovery.",
  searchTitle: "Payment References: Order Numbers, Attempts and Gateway IDs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/merchant-id", "/company/blog/payment-api-retries"],
  sections: [
    { id: "one-order-several-events", title: "The order stays recognizable while its payment history grows" },
    { id: "put-the-account-beside-the-reference", title: "Keep the store and environment attached" },
    { id: "identity-after-restoration", title: "A restored store must not reuse another payment’s identity" },
    { id: "accept-a-findable-payment", title: "Make finding the payment part of accepting the connection" },
  ],
  sources: [
    { label: "Cybersource: Merchant reference, request ID and account search fields", href: "https://developer.cybersource.com/docs/cybs/en-us/txn-search/developer/all/rest/txn-search/txn-search-intro/txn-filtering.html" },
    { label: "Cybersource: Merchant reference rules and account qualifications", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/client-ref-info-aa/client-ref-info-code.html" },
    { label: "Cybersource: Customer purchase order references", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/so/api-fields/order-info-invoice-details-purchase-order-num.html" },
    { label: "Cybersource: Separate test and production environments", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
    { label: "Amazon RDS: What a point in time database restore recovers", href: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html" },
    { label: "OWASP: Payment correlation records and sensitive data boundaries", href: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html" },
  ],
};
