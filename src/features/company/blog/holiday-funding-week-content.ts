import type { BlogArticle } from "./content";

export const holidayFundingWeekArticle: BlogArticle = {
  path: "/company/blog/bank-holiday-funding-week-friday-sales",
  title: "The store stays open. The funding week gets shorter.",
  description: "Plan a US bank holiday around actual payout records, capture cutoffs and spending dates. Friday sales do not necessarily become one deposit after the weekend.",
  summary: "A busy weekend can increase sales while leaving a cash gap before the next bank credit. Plan the commitments on either side of a holiday and explain split deposits from their included activity.",
  searchTitle: "Bank Holiday Merchant Funding and Split Friday Deposits",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/calculate-net-cash-flow"],
  sections: [
    { id: "which-calendar", title: "Use the calendar for the transfer that will actually happen" },
    { id: "friday-is-not-a-payout", title: "Friday is a sales date, not a deposit reference" },
    { id: "plan-the-gap", title: "Find the commitment that falls before the money" },
    { id: "after-the-holiday", title: "Explain what arrived and keep the remainder visible" },
  ],
  sources: [
    { label: "Federal Reserve Financial Services: FedACH holiday processing schedule", href: "https://www.frbservices.org/about/holiday-schedules/" },
    { label: "Adyen: Pass through payout batches and holiday effects", href: "https://docs.adyen.com/account/pass-through-payout" },
    { label: "Adyen: Sales day payouts and holiday timing", href: "https://docs.adyen.com/account/sales-day-payout" },
    { label: "Etail Depot: US funding arrangements, cutoffs and bank receipt", href: "/company/legal/payouts-and-reserves" },
  ],
};
