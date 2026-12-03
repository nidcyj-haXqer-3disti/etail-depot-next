import type { BlogArticle } from "./content";

export const marketplaceDepositRecordsArticle: BlogArticle = {
  path: "/company/blog/marketplace-deposits-direct-store-reconciliation",
  title: "The marketplace deposit belongs to a different set of records",
  description: "A merchant selling through a marketplace and its own website needs to trace each deposit to the account that paid it. Keep marketplace deductions and imported orders identifiable.",
  summary: "The same stock can sell through two payment arrangements. Matching their deposits begins with the original order, account and payout records.",
  searchTitle: "Reconciling Marketplace Deposits Alongside Direct Store Payments",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/marketplace-to-own-payment-account", "/company/blog/bank-reconciliation-statement"],
  sections: [
    { id: "whose-record-explains-it", title: "Start with the account that sent the money" },
    { id: "the-difference-has-parts", title: "A smaller deposit is not all fees" },
    { id: "one-sale-in-two-systems", title: "An imported order is still the same sale" },
  ],
  sources: [
    { label: "eBay: Transaction reports, payout references and financial statements", href: "https://www.ebay.com/help/selling/fees-credits-invoices/reconciling-ebay-sles-transactions?id=4847" },
    { label: "eBay: Payout details, transactions and fund status in Seller Hub", href: "https://www.ebay.com/help/selling/selling-tools/seller-hub/seller-hub-payouts-tab?id=4798" },
  ],
};
