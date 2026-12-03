import type { BlogArticle } from "./content";

export const achDeliveryRecoveryArticle: BlogArticle = {
  "path": "/company/blog/ach-return-after-order-delivery",
  "title": "The order arrived. The ACH payment came back.",
  "description": "When an ACH payment returns after delivery, connect the payment evidence, order history and customer conversation before arranging recovery or another collection.",
  "summary": "Your customer has the goods, but the collection did not stay paid. Recovering the sale starts with a clear account of what happened, not an automatic second debit.",
  "searchTitle": "ACH return after delivery: recovering the sale without duplicate collection",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-returns-and-ach-debit-return-charges",
    "/company/blog/ach-authorization-record-customer-copy"
  ],
  "sections": [
    {
      "id": "what-is-still-owed",
      "title": "Separate the payment failure from the dispute over the sale"
    },
    {
      "id": "one-case",
      "title": "Bring the order and the payment into the same conversation"
    },
    {
      "id": "next-order",
      "title": "Change the next delivery decision, not the past record"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: eCheck returns and settlement adjustments",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/echeck/user/all/rest/echeck-user-guide/echeck-txnprocess-overview/echeck-txnprocess-settlement/echeck-txnprocess-returns.html"
    },
    {
      "label": "Stripe: ACH disputes and proof of authorization inquiries",
      "href": "https://docs.stripe.com/payments/ach-direct-debit"
    },
    {
      "label": "Nacha: Reinitiation restrictions",
      "href": "https://www.nacha.org/rules/ach-network-risk-and-enforcement-topics"
    }
  ]
};
