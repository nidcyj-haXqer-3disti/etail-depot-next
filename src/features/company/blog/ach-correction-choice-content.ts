import type { BlogArticle } from "./content";

export const achCorrectionChoiceArticle: BlogArticle = {
  "path": "/company/blog/ach-return-refund-reversal-duplicate-payment",
  "title": "Undoing an ACH mistake takes more than pressing Refund.",
  "description": "ACH returns, merchant refunds and reversals have different purposes. Identify the original entries and any pending credits before correcting a duplicate collection.",
  "summary": "Two collections for one invoice need prompt attention. The correction should leave the customer with the right balance, not another unexplained debit or a second credit.",
  "searchTitle": "ACH return, refund or reversal: correcting duplicate collections",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-returns-and-ach-debit-return-charges",
    "/company/blog/ach-trace-number"
  ],
  "sections": [
    {
      "id": "identify-the-error",
      "title": "First establish whether there really are two collections"
    },
    {
      "id": "choose-the-action",
      "title": "Three actions that do different work"
    },
    {
      "id": "two-credits",
      "title": "A refund can cross a return already on its way"
    },
    {
      "id": "close-the-loop",
      "title": "Explain the correction the customer will actually see"
    }
  ],
  "sources": [
    {
      "label": "Nacha: Permitted reversal reasons and timing",
      "href": "https://www.nacha.org/rules/reversals-and-enforcement"
    },
    {
      "label": "Stripe: Separate ACH refund credits and overlapping disputes",
      "href": "https://docs.stripe.com/payments/ach-direct-debit"
    },
    {
      "label": "Cybersource: eCheck credits and refunds",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/echeck/user/all/rest/echeck-user-guide/echeck-txnprocess-overview/echeck-txnprocess-settlement/echeck-txnprocess-creditsrefunds.html"
    }
  ]
};
