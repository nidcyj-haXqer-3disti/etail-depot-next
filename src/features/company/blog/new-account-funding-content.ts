import type { BlogArticle } from "./content";

export const newAccountFundingArticle: BlogArticle = {
  path: "/company/blog/new-merchant-account-funding-baseline",
  title: "Your next store needs its own funding forecast",
  description: "A new merchant ID, added location or changed sales channel can alter the path from sales to bank receipt. Establish the funding pattern before relying on it.",
  summary: "The first store’s deposit history is useful experience. The next store still needs its own account terms, matched receipts and a realistic cash calendar.",
  searchTitle: "New Merchant ID Funding and Additional Store Payouts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/same-store-payment-growth-comparison", "/company/blog/one-sales-report-separate-payment-funding"],
  sections: [
    { id: "what-the-new-account-inherits", title: "The new store does not inherit a deposit promise" },
    { id: "changed-sales-channel", title: "The same sales total can travel through a different calendar" },
    { id: "first-relevant-receipt", title: "Find the deposit that actually belongs to the change" },
    { id: "ordinary-funding-pattern", title: "Build the ordinary pattern after the first receipt" },
  ],
  sources: [
    { label: "Stripe: Initial payouts and subsequent payout schedules", href: "https://docs.stripe.com/payouts" },
    { label: "Trolleys: Another DBA and its additional merchant ID", href: "/resources/merchant-account-setup#additional-mid" },
    { label: "Trolleys: Account funding terms and payout records", href: "/company/legal/payouts-and-reserves" },
    { label: "Trolleys: Approved business activity and account changes", href: "/company/legal/merchant-services#approval" },
  ],
};
