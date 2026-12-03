import type { BlogArticle } from "./content";

export const changedPayoutBankArticle: BlogArticle = {
  path: "/company/blog/closed-bank-account-returned-merchant-payout",
  title: "Your bank account changed. The earlier payout did not.",
  description: "New receiving details can leave an earlier merchant payout headed for the old bank. Follow that transfer through its actual destination and any return before treating the bank change as finished.",
  summary: "A closed receiving account creates two jobs: establish what happened to the existing payout and confirm where future eligible payouts will go. A saved bank change completes neither investigation by itself.",
  searchTitle: "Closed Bank Account: Returned Merchant Payouts and Bank Changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/ach-trace-number", "/company/blog/payment-settlement-and-payouts"],
  sections: [
    { id: "destination-belongs-to-transfer", title: "The destination belongs to the transfer" },
    { id: "closed-does-not-mean-returned", title: "A closed account is not a return receipt" },
    { id: "correction-and-replacement", title: "Correct the destination and account for the money" },
    { id: "before-bank-closure", title: "Finish the bank change around the remaining work" },
  ],
  sources: [
    { label: "Stripe: Bank changes, payouts in transit and closed accounts", href: "https://support.stripe.com/questions/bank-accounts-and-payouts-faq" },
    { label: "Stripe: Payout failure reporting and later status changes", href: "https://docs.stripe.com/payouts#payout-failures" },
    { label: "Nacha: Administrative return reasons and return processing", href: "https://www.nacha.org/news/ach-operations-bulletin-1-2025-same-day-processing-ach-returns-rdfis" },
    { label: "Federal Reserve: ACH payment trace inquiries between banks", href: "https://www.frbservices.org/resources/financial-services/fedach-services-resources/exception-resolution-service-quick-reference-guide-qrg/exception-resolution-service-case-types/payment-trace-request-ptr/" },
    { label: "Trolleys: Receiving bank changes and failed payouts", href: "/company/legal/payouts-and-reserves#bank-account" },
  ],
};
