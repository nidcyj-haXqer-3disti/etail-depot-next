import type { BlogArticle } from "./content";

export const differentCardRecoveryArticle: BlogArticle = {
  "path": "/company/blog/measuring-different-card-recovery",
  "title": "The second card worked. What did the offer recover?",
  "description": "Measure another-card recovery from the original declined orders, including customers who do not try again. Separate observed sales from claims about what the offer caused.",
  "summary": "A high success rate among customers who choose another card can conceal how few declined orders return. Count the whole eligible group and keep incomplete outcomes visible.",
  "searchTitle": "Measuring Recovery When Customers Choose Another Card",
  "relatedPaths": [
    "/company/blog/payment-analytics",
    "/company/blog/customer-support-after-card-decline"
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "original-group",
      "title": "Begin with the orders that needed an answer"
    },
    {
      "id": "three-different-rates",
      "title": "The denominator changes the story"
    },
    {
      "id": "observed-and-caused",
      "title": "A later purchase does not prove the offer caused it"
    }
  ],
  "sources": [
    {
      "label": "Stripe: How repeat payment attempts are grouped",
      "href": "https://docs.stripe.com/payments/analytics/acceptance"
    },
    {
      "label": "Cybersource: Resolve unknown payment outcomes before further action",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/spg/rest/payments/payments-intro/timeouts-intro.html"
    },
    {
      "label": "Adyen: Separate authorization, capture and later payment stages",
      "href": "https://docs.adyen.com/reporting/reports-and-the-payments-lifecycle/"
    },
    {
      "label": "NIST: Random assignment in experimental designs",
      "href": "https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm"
    }
  ]
};
