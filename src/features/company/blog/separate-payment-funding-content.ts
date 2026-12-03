import type { BlogArticle } from "./content";

export const separatePaymentFundingArticle: BlogArticle = {
  path: "/company/blog/one-sales-report-separate-payment-funding",
  title: "One sales report does not mean one deposit",
  description: "A checkout can combine payments whose funds arrive through different arrangements. Follow each funding source before treating the day’s sales as available cash.",
  summary: "The sales total is useful for understanding demand. It is a poor promise of tomorrow’s deposit when different payment arrangements sit behind it.",
  searchTitle: "Separate Card and ACH Funding in One Cash Forecast",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/card-vs-ach-payments"],
  sections: [
    { id: "who-funds-the-payment", title: "Start with who owes the deposit" },
    { id: "one-forecast-different-dates", title: "Keep one forecast, with different dates" },
    { id: "part-of-an-order", title: "The order may contain more than one receipt" },
  ],
  sources: [
    { label: "Adyen: Payments settled by an external acquirer", href: "https://docs.adyen.com/reporting/settlement-reconciliation/transaction-level/external-settlement-detail-report" },
    { label: "Trolleys: Funding schedules, calculations and records", href: "/company/legal/payouts-and-reserves" },
    { label: "Trolleys: ACH availability and account approval", href: "/services/ach-payments" },
  ],
};
