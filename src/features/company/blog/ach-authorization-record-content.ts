import type { BlogArticle } from "./content";

export const achAuthorizationRecordArticle: BlogArticle = {
  "path": "/company/blog/ach-authorization-record-customer-copy",
  "title": "Can you show what the customer agreed to?",
  "description": "ACH authorization evidence needs the accepted terms, customer action and matching collection. Keep readable customer copies and retrievable records when forms or systems change.",
  "summary": "The bank asks for proof of one ACH payment. A signed form exists somewhere, but the current template is different. The useful record is the one tied to that collection.",
  "searchTitle": "ACH Authorization Records, Customer Copies and Proof Requests",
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
      "id": "the-record-you-need",
      "title": "The current form cannot explain an earlier payment"
    },
    {
      "id": "a-copy-for-the-customer",
      "title": "A customer copy should survive checkout"
    },
    {
      "id": "from-paper-to-record",
      "title": "Searchable does not always mean trustworthy"
    },
    {
      "id": "answering-the-request",
      "title": "Answer the request for the actual collection"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Consumer copies and proof of authorization requests",
      "href": "https://www.nacha.org/news/importance-compliant-ach-authorizations"
    },
    {
      "label": "Nacha: Evidence supporting WEB authorization",
      "href": "https://www.nacha.org/system/files/2022-11/WEB_Proof_of_Authorization_Industry_Practices.pdf"
    },
    {
      "label": "CFPB: Copies and authentication for covered preauthorized transfers",
      "href": "https://www.consumerfinance.gov/rules-policy/regulations/1005/10/"
    }
  ]
};
