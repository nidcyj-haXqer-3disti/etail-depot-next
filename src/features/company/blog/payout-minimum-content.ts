import type { BlogArticle } from "./content";

export const payoutMinimumArticle: BlogArticle = {
  path: "/company/blog/minimum-payout-small-merchant-balance",
  title: "The balance is positive. Why was no payout sent?",
  description: "A small balance may be below a payout threshold, retained by a setting or still unavailable. Establish the actual reason before treating it as missing money.",
  summary: "The last few dollars deserve an explanation too. A transfer minimum, an amount kept in the account and a reserve are different conditions with different next steps.",
  searchTitle: "Minimum Payout Amounts and Small Merchant Balances",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/reserve-balance-reduction-payout-records"],
  sections: [
    { id: "which-balance", title: "Positive does not tell you which balance is available" },
    { id: "different-minimums", title: "Two minimums can mean different things" },
    { id: "the-last-payout", title: "Finish the small balance before forgetting the account" },
  ],
  sources: [
    { label: "Stripe: Minimum payout amounts", href: "https://docs.stripe.com/payouts#minimum-payout-amounts" },
    { label: "Stripe: Payout schedules and currency-specific thresholds", href: "https://support.stripe.com/questions/payout-schedules-faq" },
    { label: "Stripe: Retained minimum balances for automatic payouts", href: "https://docs.stripe.com/payouts/minimum-balances-for-automatic-payouts" },
    { label: "Trolleys: Funding records and final accounting", href: "/company/legal/payouts-and-reserves" },
  ],
};
