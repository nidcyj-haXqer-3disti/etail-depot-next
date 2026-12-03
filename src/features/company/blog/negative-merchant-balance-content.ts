import type { BlogArticle } from "./content";

export const negativeMerchantBalanceArticle: BlogArticle = {
  path: "/company/blog/negative-merchant-balance-new-sales",
  title: "New sales can pay for last month’s refunds",
  description: "A negative merchant balance can use incoming sales to settle earlier obligations before a payout is available. Follow the opening deficit, new credits and recovery already in progress.",
  summary: "Current sales may be healthy while their funding pays for earlier refunds and fees. The business still needs cash to fulfill the orders it is receiving now.",
  searchTitle: "Negative Merchant Balances: New Sales, Refunds and Later Fees",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/partial-refunds", "/company/blog/payment-settlement-and-payouts"],
  sections: [
    { id: "earlier-sales", title: "The return belongs to an earlier sale" },
    { id: "deficit-forward", title: "Carry the deficit forward once" },
    { id: "recovery-in-progress", title: "Check what is already being recovered" },
  ],
  sources: [
    { label: "Adyen: Negative balances carried between settlement batches", href: "https://docs.adyen.com/reporting/balance-transfers/" },
    { label: "Trolleys: Payout calculations and authorized recovery", href: "/company/legal/payouts-and-reserves" },
    { label: "Trolleys: Fee statements and collection timing", href: "/company/legal/fees#statements" },
  ],
};
