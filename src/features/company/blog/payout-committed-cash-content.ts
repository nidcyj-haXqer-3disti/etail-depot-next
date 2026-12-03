import type { BlogArticle } from "./content";

export const payoutCommittedCashArticle: BlogArticle = {
  path: "/company/blog/payout-tips-tax-shipping-committed-cash",
  title: "The payout arrived. It is not all yours to spend.",
  description: "Tips, sales tax and shipping can sit inside a merchant payout for very different reasons. Separate amounts owed under applicable rules from the cost of fulfilling your orders.",
  summary: "A deposit tells you that funds arrived. It does not tell you how much remains available after employee tips, tax obligations and the work promised to customers.",
  searchTitle: "Tips, Sales Tax and Shipping in Merchant Payouts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/processing-fees-on-shipping-and-tax", "/company/blog/calculate-net-cash-flow"],
  sections: [
    { id: "money-owed", title: "Some amounts come with obligations" },
    { id: "shipping-commitment", title: "Shipping is a cost commitment of a different kind" },
    { id: "cash-available", title: "Put the commitments beside the deposit" },
  ],
  sources: [
    { label: "US Department of Labor: Tipped employees under the FLSA", href: "https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-FLSA" },
    { label: "New York State: Sales tax responsibilities and trust funds", href: "https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/business_info.htm" },
    { label: "Trolleys: Processing calculations and tax responsibilities", href: "/company/legal/fees" },
  ],
};
