import type { BlogArticle } from "./content";

export const movingPayoutEstimateArticle: BlogArticle = {
  path: "/company/blog/merchant-payout-date-keeps-changing",
  title: "The payout date moved. Your supplier’s deadline did not.",
  description: "When a merchant payout estimate changes, identify what moved and what remains unconfirmed. Keep the original date, transfer record and next action connected.",
  summary: "Refreshing the payout screen can produce another date without producing an explanation. The business needs to know what changed before committing the money again.",
  searchTitle: "Why Your Merchant Payout Date Keeps Changing",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/forecast-accounts-payable"],
  sections: [
    { id: "a-date-needs-a-fact", title: "A new date needs a new fact" },
    { id: "one-unfinished-case", title: "Keep one unfinished case through every handoff" },
  ],
  sources: [
    { label: "Stripe: Changed payout dates and missing transfers", href: "https://support.stripe.com/questions/where-is-my-payout-faq-for-late-and-missing-payouts" },
    { label: "Stripe: Estimated payouts and funds availability", href: "https://support.stripe.com/questions/payout-schedules-faq" },
    { label: "Trolleys: Funding records and account responsibilities", href: "/company/legal/payouts-and-reserves#funding-record" },
    { label: "FTC: Limiting and protecting business records", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
  ],
};
