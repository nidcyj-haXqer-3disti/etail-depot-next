import type { BlogArticle } from "./content";

export const achVerificationEconomicsArticle: BlogArticle = {
  "path": "/company/blog/bank-verification-cost-data-permissions",
  "title": "Your ACH price does not tell you what bank verification costs",
  "description": "Compare bank verification charges by the events that trigger them, the data you actually need and the customer effort involved. A low payment rate is only one part of an ACH quote.",
  "summary": "The debit fee is easy to compare. The cost of connecting an account, refreshing its data and helping a customer finish can be harder to see.",
  "searchTitle": "Bank verification costs: ACH quotes, data access and repeat checks",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-verification",
    "/company/blog/authorization-fees-failed-payments"
  ],
  "sections": [
    {
      "id": "what-starts-the-meter",
      "title": "Find the event that starts the meter"
    },
    {
      "id": "what-the-data-will-change",
      "title": "Every extra data request needs a reason"
    },
    {
      "id": "cost-of-a-finished-purchase",
      "title": "Measure the cost of a finished purchase"
    }
  ],
  "sources": [
    {
      "label": "Stripe: Financial Connections pricing units",
      "href": "https://stripe.com/financial-connections"
    },
    {
      "label": "Stripe: Data permissions and bank connection flow",
      "href": "https://docs.stripe.com/financial-connections/fundamentals"
    },
    {
      "label": "FTC: Limiting and protecting personal information",
      "href": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"
    },
    {
      "label": "Trolleys: ACH account terms",
      "href": "/services/ach-payments"
    }
  ]
};
