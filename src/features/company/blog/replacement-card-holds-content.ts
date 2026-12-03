import type { BlogArticle } from "./content";

export const replacementCardHoldsArticle: BlogArticle = {
  path: "/company/blog/changing-cards-overlapping-authorization-holds",
  title: "The customer changed cards. The first hold stayed.",
  description: "Changing the card on an order can leave an earlier authorization unresolved. Keep the replacement payment, unused hold and customer explanation connected.",
  summary: "One purchase can leave activity on two cards. The merchant needs to resolve the unused authorization and explain the actual records.",
  searchTitle: "Changing Payment Cards: Resolve Overlapping Authorization Holds",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-authorization", "/company/blog/payment-api-retries"],
  sections: [
    { id: "earlier-instruction", title: "The replacement does not erase the earlier instruction" },
    { id: "customer-amounts", title: "Explain the amounts the customer actually sees" },
    { id: "one-history", title: "Keep one purchase with a traceable history" },
  ],
  sources: [
    { label: "Cybersource: Authorization reversals and original transaction references", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpx/rest/payments/payments-processing-basic-intro/payments-processing-basic-auth-reversal-intro.html" },
    { label: "Mastercard: Transaction Processing Rules, authorization reversals", href: "https://www.mastercard.us/content/dam/public/mastercardcom/na/global-site/documents/transaction-processing-rules.pdf" },
    { label: "Visa: Authorization holds, reversals and matching transaction records", href: "https://usa.visa.com/content/dam/VCOM/regional/na/us/support-legal/documents/authorization-and-reversal-processing-best-practices-for-merchants.pdf" },
  ],
};
