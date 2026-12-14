import type { BlogArticle } from "./content";

/** Retired archive G0608, adapted around the merchant's unfinished sale. */
export const chargebackArticle: BlogArticle = {
  path: "/company/blog/what-is-a-chargeback",
  title: "The sale was finished. Then came the chargeback.",
  description: "A chargeback can reverse all or part of a card payment after a sale. Understand the difference from a refund, what evidence matters and how to avoid paying twice.",
  summary: "A chargeback reverses all or part of a card payment through the card issuer. Check the deadline, match the claim to the order and look for a prior refund.",
  searchTitle: "What is a chargeback? How merchants can respond",
  relatedPaths: ["/company/blog/customer-communication-during-chargeback", "/company/blog/chargeback-representment"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "Stripe: Partial disputes, currency conversion and combined disputed payments", href: "https://docs.stripe.com/disputes/how-disputes-work#disputed-amount" },
    { label: "Stripe: Dispute notifications and multiple cases for one payment", href: "https://docs.stripe.com/disputes/responding" },
    { label: "Visa: Merchant dispute resolution and prevention", href: "https://www.visa.com/en-us/support/business/dispute-resolution" },
    { label: "Visa: Dispute conditions and response evidence", href: "https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf" },
    { label: "Mastercard: Responding to a disputed card payment", href: "https://www.mastercard.com/global/en/news-and-trends/Insights/2024/how-can-merchants-dispute-credit-card-chargebacks.html" },
    { label: "Cybersource: Case references, response dates and financial adjustments", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/developer/all/rest/reporting/reporting_fields/chargeback.html" },
  ],
};
