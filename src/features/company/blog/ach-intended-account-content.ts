import type { BlogArticle } from "./content";

export const achIntendedAccountArticle: BlogArticle = {
  "path": "/company/blog/ach-customer-selected-bank-account",
  "title": "The bank account is valid. Is it the one your customer meant to use?",
  "description": "A bank connection can succeed while selecting the wrong account. Handle names, joint accounts, savings and changed bank details without turning a correctable mistake into a second debit.",
  "summary": "An account can pass a check and still be the wrong choice for this purchase. Make the customer’s intended account visible before collection.",
  "searchTitle": "ACH account selection: names, joint accounts and corrected bank details",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-business-buyer-payer-authority",
    "/company/blog/ach-verification"
  ],
  "sections": [
    {
      "id": "make-the-choice-visible",
      "title": "A successful connection can conceal a wrong choice"
    },
    {
      "id": "a-different-name",
      "title": "A different name deserves an explanation"
    },
    {
      "id": "checking-or-savings",
      "title": "The account type belongs in the decision"
    },
    {
      "id": "correct-the-next-payment",
      "title": "Correct the instruction without losing the history"
    }
  ],
  "sources": [
    {
      "label": "Stripe: Bank connection and account selection",
      "href": "https://docs.stripe.com/financial-connections/fundamentals"
    },
    {
      "label": "Plaid: Interpreting name and ownership match results",
      "href": "https://plaid.com/docs/identity/interpreting-identity-match/"
    },
    {
      "label": "Plaid: Account ownership data and joint accounts",
      "href": "https://plaid.com/docs/api/products/identity/"
    },
    {
      "label": "Nacha: Account validation and bank Notifications of Change",
      "href": "https://www.nacha.org/rules/supplementing-fraud-detection-standards-web-debits"
    },
    {
      "label": "Trolleys: ACH availability and terms",
      "href": "/services/ach-payments"
    }
  ]
};
