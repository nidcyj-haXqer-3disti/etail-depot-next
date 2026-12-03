import type { BlogArticle } from "./content";

export const disputeLessonsArticle: BlogArticle = {
  "path": "/company/blog/learn-from-chargeback-outcomes",
  "title": "Winning the chargeback did not fix the customer experience",
  "description": "Review the service facts, submitted evidence and staff effort separately from a chargeback outcome. Find a specific change that can improve the next sale.",
  "summary": "A won dispute can conceal a broken customer promise. A lost case can reveal a handoff failure. Read what happened before deciding what the result teaches.",
  "searchTitle": "Learning From Chargeback Outcomes: Evidence, Service and Staff Effort",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "separate-the-findings",
      "title": "A result is not a score for every part of the sale"
    },
    {
      "id": "count-the-work",
      "title": "Find the work the case created"
    },
    {
      "id": "change-the-next-sale",
      "title": "Make one change you can later recognize"
    }
  ],
  "relatedPaths": [
    "/company/blog/average-chargeback-rate",
    "/company/blog/chargeback-notice-staff-leave"
  ],
  "sources": [
    {
      "label": "Stripe: Outcome definitions, response decisions and incomplete win rates",
      "href": "https://docs.stripe.com/payments/analytics/disputes"
    },
    {
      "label": "Stripe: Claim details, submitted responses and issuer decision documents",
      "href": "https://docs.stripe.com/disputes/responding"
    },
    {
      "label": "Visa: Preventing avoidable disputes through clearer customer information",
      "href": "https://www.visa.com/en-us/support/business/dispute-resolution"
    },
    {
      "label": "Trolleys: Case records and account outcomes",
      "href": "/services/disputes"
    }
  ]
};
