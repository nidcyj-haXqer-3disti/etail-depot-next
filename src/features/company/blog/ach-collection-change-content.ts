import type { BlogArticle } from "./content";

export const achCollectionChangeArticle: BlogArticle = {
  "path": "/company/blog/ach-collection-date-amount-changes",
  "title": "Your invoice changed. Did the ACH permission change with it?",
  "description": "A revised invoice does not automatically revise ACH authorization. Check changed amounts, collection dates and withdrawn permission against the actual payment status.",
  "summary": "The delivery moved, an extra item was added, or the customer asked you to wait. Before adjusting the bank debit, establish which agreement changed and what has already been submitted.",
  "searchTitle": "Changing an ACH Debit Amount or Collection Date",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/how-recurring-ach-payments-work",
    "/company/blog/ach-rejection-codes"
  ],
  "sections": [
    {
      "id": "invoice-is-not-instruction",
      "title": "An invoice edit is not a payment instruction"
    },
    {
      "id": "which-date",
      "title": "Which date did the customer agree to?"
    },
    {
      "id": "a-different-amount",
      "title": "A different amount needs a reason and authority"
    },
    {
      "id": "permission-withdrawn",
      "title": "When the customer says to stop"
    },
    {
      "id": "close-the-loop",
      "title": "Close the loop with one accurate account"
    }
  ],
  "sources": [
    {
      "label": "CFPB: Varying amounts and preauthorized consumer transfers",
      "href": "https://www.consumerfinance.gov/rules-policy/regulations/1005/10/"
    },
    {
      "label": "CFPB: Revoking automatic payment permission and the underlying contract",
      "href": "https://www.consumerfinance.gov/ask-cfpb/how-do-i-stop-automatic-payments-from-my-bank-account-en-2023/"
    },
    {
      "label": "Nacha: ACH authorization terms and revocation",
      "href": "https://www.nacha.org/news/importance-compliant-ach-authorizations"
    }
  ]
};
