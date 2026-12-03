import type { BlogArticle } from "./content";

export const checkoutReleaseDeclinesArticle: BlogArticle = {
  "path": "/company/blog/decline-spike-after-checkout-change",
  "title": "The declines began after the release. Start with the changed journey.",
  "description": "A decline spike after a checkout update needs a precise investigation. Identify affected journeys, verify payment outcomes and separate a release defect from reporting or sales mix changes.",
  "summary": "The timing of a payment problem is a useful lead. Build the case from the customer path, request and provider result before deciding what to repair or restore.",
  "searchTitle": "Investigating Payment Declines After a Checkout Change",
  "relatedPaths": [
    "/company/blog/invalid-payment-amount-checkout",
    "/company/blog/payment-migration-rollback-decision"
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "locate-the-change",
      "title": "Find the purchase path that actually changed"
    },
    {
      "id": "first-disagreement",
      "title": "Follow the first disagreement"
    },
    {
      "id": "contain-and-investigate",
      "title": "Protect purchases while the explanation is unfinished"
    },
    {
      "id": "evidence-for-repair",
      "title": "Close the investigation with a narrower claim"
    }
  ],
  "sources": [
    {
      "label": "Visa Acceptance Solutions: Request errors, declines and transaction results",
      "href": "https://support.visaacceptance.com/knowledgebase/article/KA-04103/en-us"
    },
    {
      "label": "Cybersource: Unknown outcomes after transaction timeouts",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/spg/rest/payments/payments-intro/timeouts-intro.html"
    },
    {
      "label": "Stripe: Which failures network authorization rates exclude",
      "href": "https://docs.stripe.com/payments/analytics/acceptance"
    },
    {
      "label": "Microsoft Research: Changes to logging and affected populations",
      "href": "https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-post-experiment-stage/"
    }
  ]
};
