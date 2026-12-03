import type { BlogArticle } from "./content";

export const achSinglePermissionArticle: BlogArticle = {
  "path": "/company/blog/single-ach-payment-authorization",
  "title": "One ACH payment should not become permission for the next",
  "description": "An invoice and bank details do not establish permission for another ACH debit. Make the agreed payment, timing and customer consent clear before collection.",
  "summary": "A customer pays one invoice by bank debit. Weeks later, another invoice arrives. The saved account is convenient, but what did the customer actually authorize?",
  "searchTitle": "Single ACH Payment Authorization: Scope, Consent and Online Checkout",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-debit",
    "/company/blog/how-recurring-ach-payments-work"
  ],
  "sections": [
    {
      "id": "the-sale-and-the-debit",
      "title": "The sale and the debit are different agreements"
    },
    {
      "id": "one-collection",
      "title": "Make one payment mean one payment"
    },
    {
      "id": "the-online-choice",
      "title": "Let the online choice say what it does"
    },
    {
      "id": "after-the-first-payment",
      "title": "The next invoice needs its own decision"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Clear ACH authorization terms and consumer copies",
      "href": "https://www.nacha.org/news/importance-compliant-ach-authorizations"
    },
    {
      "label": "Nacha: WEB authorization and authentication practices",
      "href": "https://www.nacha.org/system/files/2022-11/WEB_Proof_of_Authorization_Industry_Practices.pdf"
    },
    {
      "label": "Nacha: Single, recurring and standing authorization distinctions",
      "href": "https://www.nacha.org/rules/meaningful-modernization"
    }
  ]
};
