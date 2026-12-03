import type { BlogArticle } from "./content";

export const campaignCashGapArticle: BlogArticle = {
  path: "/company/blog/promotion-cash-gap-before-payouts",
  title: "The campaign looks affordable until you put dates on it.",
  description: "Stock, advertising and payroll can fall due before a promotion’s payments reach the bank. Find the lowest cash point before committing to the campaign.",
  summary: "The sales forecast can be right and the launch can still run short of cash. The decision depends on which bills arrive before the money, not just what remains at the end.",
  searchTitle: "Planning a Promotion’s Cash Gap Before Merchant Payouts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/calculate-working-capital", "/company/blog/ecommerce-discounts"],
  sections: [
    { id: "the-lowest-cash-point", title: "The difficult number is in the middle of the week" },
    { id: "the-sale-must-become-cash", title: "An order forecast is not a bank receipt forecast" },
    { id: "change-the-commitment", title: "Change the commitment before the campaign makes it" },
  ],
  sources: [
    { label: "Bank of America: Forecasting the timing of cash commitments", href: "https://business.bankofamerica.com/en/resources/cash-flow-management-basics-for-small-businesses" },
    { label: "Trolleys: Funds availability and payout calculations", href: "/company/legal/payouts-and-reserves#calculation" },
    { label: "Trolleys: Account funding arrangements", href: "/company/legal/payouts-and-reserves#funding-record" },
  ],
};
