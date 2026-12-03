import type { BlogArticle } from "./content";

export const reserveMovementsArticle: BlogArticle = {
  path: "/company/blog/reserve-balance-reduction-payout-records",
  title: "The reserve fell. The money did not reach your bank.",
  description: "A lower reserve balance can reflect a release, a refund, a dispute or a correction. Find the matching movement before treating the reduction as incoming cash.",
  summary: "A reserve reduction is encouraging only when you know where the money went. Follow the adjustment into its next record before adding it to a bank forecast.",
  searchTitle: "Reserve Balance Reductions, Refunds and Merchant Payouts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/calculate-net-cash-flow"],
  sections: [
    { id: "find-the-other-entry", title: "Find the other side of the reduction" },
    { id: "a-refund-is-not-spare-cash", title: "A refund can release funds without creating spare cash" },
    { id: "finish-the-reserve", title: "Removing the reserve leaves a final accounting job" },
  ],
  sources: [
    { label: "Stripe: Reserve status and transaction adjustments", href: "https://support.stripe.com/questions/view-reserve-status-and-details-in-dashboard" },
    { label: "Stripe: Use of reserves for refunds and disputes", href: "https://support.stripe.com/questions/reserves-frequently-asked-questions" },
    { label: "Square: Refund-related reserve movements and transfer timing", href: "https://squareup.com/help/us/en/article/6832-reserves-faq" },
    { label: "Trolleys: Recovery records, release and closure", href: "/company/legal/payouts-and-reserves" },
  ],
};
