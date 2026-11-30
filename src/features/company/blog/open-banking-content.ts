import type { BlogArticle } from "./content";

/** Archive G1952, adapted around permission and the merchant's payment outcome. */
export const openBankingArticle: BlogArticle = {
  path: "/company/blog/open-banking-api",
  title: "Connecting a bank account is not the same as paying",
  description: "Bank access, permission to collect and money received are separate events. Your checkout needs to tell the customer and your team which one has actually happened.",
  summary: "A successful bank connection can leave an order unpaid. Understand what the customer agreed to and what your business can safely do next.",
  searchTitle: "Open banking APIs: bank access is not payment permission",
  relatedPaths: ["/company/blog/is-pay-by-bank-safe", "/company/blog/ach-verification"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "CFPB: Authorization for recurring transfers from consumer accounts", href: "https://www.consumerfinance.gov/rules-policy/regulations/1005/10/" },
    { label: "Plaid: Account connections, payment processing and lost consent", href: "https://plaid.com/docs/auth/" },
    { label: "Nacha: Consumer ACH debit authorization", href: "https://www.nacha.org/news/importance-compliant-ach-authorizations" },
    { label: "TrueLayer: Authorization, execution and settlement statuses", href: "https://docs.truelayer.com/docs/payment-statuses" },
  ],
};
