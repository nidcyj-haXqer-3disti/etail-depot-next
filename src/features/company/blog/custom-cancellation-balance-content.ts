import type { BlogArticle } from "./content";

export const customCancellationBalanceArticle: BlogArticle = {
  path: "/company/blog/custom-order-cancellation-deposit-balance",
  title: "What is left to settle when a custom order stops?",
  description: "A canceled custom order leaves work, costs and a payment to resolve. Separate what happened from what the business may retain, then explain the remaining balance.",
  summary: "Proof approval and money spent do not settle a canceled project. Connect the original agreement, work completed and permitted refund before closing the order.",
  searchTitle: "Custom Order Cancellation: Deposits, Work and Refund Balances",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/deposits-milestone-billing-merchant-review", "/company/blog/service-milestone-chargeback-evidence"],
  sections: [
    { id: "stop-at-the-right-stage", title: "Find the work that existed when the request arrived" },
    { id: "costs-and-entitlement", title: "The cost record is evidence, not the answer" },
    { id: "close-the-right-records", title: "End the project without losing the payment history" },
  ],
  sources: [
    { label: "Michigan Attorney General: Contract cancellation rights and costs", href: "https://www.michigan.gov/consumerprotection/protect-yourself/consumer-alerts/shopping/contract-cancellation-information-for-consumers" },
    { label: "FTC: Shipping promises, delays and required refunds", href: "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule" },
    { label: "Square US: Refunding an invoice deposit", href: "https://squareup.com/help/us/en/article/6581-request-deposits-with-square-invoices" },
    { label: "Trolleys: Refunds and payment records", href: "/services/refunds" },
  ],
};
