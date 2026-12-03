import type { BlogArticle } from "./content";

export const achMicrodepositAbuseArticle: BlogArticle = {
  "path": "/company/blog/ach-microdeposit-abuse-merchant-controls",
  "title": "A few cents can expose a much larger payment problem",
  "description": "Unusual ACH microdeposit activity can signal abuse before a normal customer payment occurs. Monitor verification requests, protect support recovery and give suspicious activity a clear owner.",
  "summary": "Small verification entries still move real money. A merchant needs to notice when the bank check itself becomes the activity being exploited.",
  "searchTitle": "ACH microdeposit fraud: verification monitoring and merchant response",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/unfinished-ach-bank-verification",
    "/company/blog/verify-payment-support-calls-remote-access"
  ],
  "sections": [
    {
      "id": "small-is-not-harmless",
      "title": "The amount is small. The pattern matters."
    },
    {
      "id": "one-owner-for-the-pattern",
      "title": "Give the pattern an owner"
    },
    {
      "id": "help-without-defeating-the-check",
      "title": "Support should help the customer, not answer the test"
    },
    {
      "id": "close-the-loop",
      "title": "Resolve the activity before calling the fix complete"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Micro-Entry fraud detection and monitoring",
      "href": "https://www.nacha.org/micro-entries"
    },
    {
      "label": "Nacha: Verification entries move real money",
      "href": "https://www.nacha.org/news/phase-2-micro-entries-rule-effective-march-17"
    },
    {
      "label": "FTC: Protecting personal information in business processes",
      "href": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"
    },
    {
      "label": "Trolleys: ACH account availability",
      "href": "/services/ach-payments"
    }
  ]
};
