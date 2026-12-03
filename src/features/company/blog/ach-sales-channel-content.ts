import type { BlogArticle } from "./content";

export const achSalesChannelArticle: BlogArticle = {
  "path": "/company/blog/ach-authorization-phone-online-sales",
  "title": "The sale started on the phone. Where did the customer authorize payment?",
  "description": "ACH authorization follows the actual account, consent channel and payment arrangement. Give sales teams a supported way to move from a phone conversation to collection.",
  "summary": "A phone order and an online consent screen can belong to the same sale. Preserve how the customer actually authorized the debit instead of guessing from where the order began.",
  "searchTitle": "ACH Authorization for Phone and Online Sales",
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
      "id": "follow-the-authorization",
      "title": "Follow the authorization through the sale"
    },
    {
      "id": "before-the-call",
      "title": "Decide what the phone team may actually do"
    },
    {
      "id": "later-instructions",
      "title": "A later payment can involve a different instruction"
    },
    {
      "id": "a-customer-can-understand",
      "title": "Train the explanation as carefully as the form"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Consumer and corporate ACH entry types",
      "href": "https://achdevguide.nacha.org/how-ach-works"
    },
    {
      "label": "Nacha: Oral and standing authorization requirements",
      "href": "https://www.nacha.org/rules/meaningful-modernization"
    },
    {
      "label": "CFPB: Preauthorized consumer transfers and oral instructions",
      "href": "https://www.consumerfinance.gov/rules-policy/regulations/1005/10/"
    },
    {
      "label": "TD Bank: Telephone entry eligibility in its treasury glossary",
      "href": "https://etreasury.td.com/webhelp/en/cb/Glossary_of_Terms.html"
    },
    {
      "label": "Trolleys: ACH payment availability",
      "href": "/services/ach-payments"
    }
  ]
};
