import type { BlogArticle } from "./content";

export const resumedPayoutBacklogArticle: BlogArticle = {
  path: "/company/blog/resumed-payouts-unpaid-batches",
  title: "Payouts resumed. What happened to the older batches?",
  description: "A new merchant payout does not prove every older batch has been funded. Match the unpaid opening amounts to actual allocations, adjustments and bank receipts.",
  summary: "The latest deposit can make a funding problem feel finished. Keep the older unpaid activity visible until the records explain what arrived, what changed and what remains outstanding.",
  searchTitle: "Checking Unpaid Batches When Merchant Payouts Resume",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/merchant-payout-date-keeps-changing"],
  sections: [
    { id: "keep-the-opening-list", title: "Keep the list that existed before the good news" },
    { id: "allocate-the-receipt", title: "Find out which money arrived" },
    { id: "explain-what-remains", title: "Close the question for each remaining amount" },
  ],
  sources: [
    { label: "Stripe: Payout reconciliation and unsettled ending balances", href: "https://docs.stripe.com/reports/payout-reconciliation" },
    { label: "Adyen: Settlement entries and payout references", href: "https://docs.adyen.com/reporting/settlement-reconciliation/transaction-level/settlement-details-report/" },
    { label: "Trolleys: Payout calculations, records and corrections", href: "/company/legal/payouts-and-reserves#calculation" },
    { label: "Trolleys: Reserve notices and restrictions", href: "/company/legal/payouts-and-reserves#reserves" },
  ],
};
