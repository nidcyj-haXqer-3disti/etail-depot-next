import type { BlogArticle } from "./content";

export const achPayerAuthorityArticle: BlogArticle = {
  "path": "/company/blog/ach-business-buyer-payer-authority",
  "title": "The buyer placed the order. Whose bank account will pay?",
  "description": "An ACH business purchase can involve a buyer, an account holder and a different person approving payment. Establish the payer and debit authority before collection.",
  "summary": "A company order arrives with its owner’s personal checking details. The invoice is clear. The permission to debit that account needs its own answer.",
  "searchTitle": "ACH Business Buyer and Payer Authority",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/b2b-payment-methods",
    "/company/blog/ach-debit"
  ],
  "sections": [
    {
      "id": "the-account-behind-the-order",
      "title": "A business invoice does not classify the bank account"
    },
    {
      "id": "who-can-say-yes",
      "title": "Find the person who can authorize this debit"
    },
    {
      "id": "another-person-pays",
      "title": "When someone else offers to pay"
    },
    {
      "id": "a-new-representative",
      "title": "Keep the relationship current when staff change"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Account types, corporate entries and authorization agreements",
      "href": "https://achdevguide.nacha.org/how-ach-works"
    },
    {
      "label": "CFPB: Regulation E account definition",
      "href": "https://www.consumerfinance.gov/rules-policy/regulations/1005/2/"
    },
    {
      "label": "Trolleys: ACH availability and collection requirements",
      "href": "/services/ach-payments"
    }
  ]
};
