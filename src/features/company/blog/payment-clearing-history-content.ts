import type { BlogArticle } from "./content";

export const paymentClearingHistoryArticle: BlogArticle = {
  path: "/company/blog/payment-clearing-account-opening-balance",
  title: "Your payment clearing balance needs a history",
  description: "A payment clearing balance should connect the books to the activity still awaiting resolution. Keep that explanation when moving to new accounting software.",
  summary: "Moving a balance into a new system is easy. Preserving which payments it represents, what has already been recorded and how later deposits clear it takes more care.",
  searchTitle: "Payment Clearing Accounts and Opening Balances After Migration",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/erp-payment-system-integration", "/company/blog/accounting-reconciliation"],
  sections: [
    { id: "meaning-of-the-balance", title: "Decide what the balance represents" },
    { id: "detail-behind-the-remainder", title: "A total needs a list behind it" },
    { id: "carry-the-history", title: "Move the explanation with the opening balance" },
    { id: "first-receipt-after-conversion", title: "The first new deposit tests the old history" },
  ],
  sources: [
    { label: "Stripe: Balance and temporary clearing account reporting models", href: "https://docs.stripe.com/reports/select-a-report" },
    { label: "Stripe: Transactions remaining at the reporting period end", href: "https://docs.stripe.com/reports/payout-reconciliation" },
    { label: "Xero: Opening balances and preconversion transactions", href: "https://central.xero.com/0/article/The-accounting-behind-Xero-conversion-balances" },
    { label: "Xero: Choosing the conversion date", href: "https://central.xero.com/0/article/Setting-your-conversion-date-US-GL?userregion=true" },
    { label: "Trolleys: Merchant and gateway reconciliation", href: "/services/reconciliation" },
  ],
};
