import type { BlogArticle } from "./content";

export const payoutReversalCreditArticle: BlogArticle = {
  path: "/company/blog/merchant-payout-reversal-correction-credit",
  title: "The payout arrived. Then the credit was removed.",
  description: "A removed merchant deposit needs a different investigation from a late payout. Connect the original transfer, later bank entry and any separate correction before closing the difference.",
  summary: "Yesterday’s receipt may no longer be money the business can use. Find out what changed, what any correction pays for and which commitment now needs another source of cash.",
  searchTitle: "Merchant Payout Reversals and Separate Correction Credits",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/negative-merchant-balance-new-sales"],
  sections: [
    { id: "what-changed", title: "Establish what changed at the bank" },
    { id: "reason-and-authority", title: "The reason determines the next action" },
    { id: "separate-correction", title: "A separate credit needs its own allocation" },
    { id: "cash-commitment", title: "Reopen the cash decision as well as the case" },
  ],
  sources: [
    { label: "Stripe: Payout reversals and subsequent failure", href: "https://docs.stripe.com/connect/payout-reversals" },
    { label: "Nacha: Permitted and improper ACH reversals", href: "https://www.nacha.org/rules/reversals-and-enforcement" },
    { label: "CFPB: Consumer account scope under Regulation E", href: "https://www.consumerfinance.gov/rules-policy/regulations/1005/2/#b" },
    { label: "Adyen: Returned payout references and balance entries", href: "https://docs.adyen.com/reporting/balance-transfers/company-payout-report" },
    { label: "Trolleys: Payout corrections, recovery and replacement", href: "/company/legal/payouts-and-reserves" },
  ],
};
