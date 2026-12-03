import type { BlogArticle } from "./content";

export const achVerificationRecoveryArticle: BlogArticle = {
  "path": "/company/blog/unfinished-ach-bank-verification",
  "title": "The customer wants to pay. Bank verification got in the way.",
  "description": "An unfinished bank check can strand a willing buyer. Help customers resume ACH verification, recognize microdeposits and choose an approved alternative without creating a second payment.",
  "summary": "The missing bank, the unfamiliar deposit and the exhausted attempt limit are different problems. Give each customer a useful route back to the same order.",
  "searchTitle": "Unfinished ACH bank verification: helping customers complete checkout",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-verification",
    "/company/blog/open-banking-api"
  ],
  "sections": [
    {
      "id": "find-the-stopping-point",
      "title": "Find out where the customer stopped"
    },
    {
      "id": "recognize-the-deposit",
      "title": "A deposit the customer cannot recognize is another obstacle"
    },
    {
      "id": "a-useful-alternative",
      "title": "Offer a different route without creating a second bill"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Account validation for WEB debits",
      "href": "https://www.nacha.org/rules/supplementing-fraud-detection-standards-web-debits"
    },
    {
      "label": "Nacha: Micro-Entry confirmation and descriptions",
      "href": "https://www.nacha.org/micro-entries"
    },
    {
      "label": "Plaid: Additional verification methods and institution coverage",
      "href": "https://plaid.com/docs/auth/coverage/"
    },
    {
      "label": "Plaid: Pending manual microdeposit verification",
      "href": "https://plaid.com/docs/auth/coverage/same-day/"
    },
    {
      "label": "Stripe: Different microdeposit formats and attempt limits",
      "href": "https://support.stripe.com/questions/verify-a-new-ach-direct-debit-customer-using-micro-deposits"
    },
    {
      "label": "Trolleys: ACH availability and account terms",
      "href": "/services/ach-payments"
    }
  ]
};
