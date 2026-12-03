import type { BlogArticle } from "./content";

export const issuerCallHandoffArticle: BlogArticle = {
  "path": "/company/blog/help-customers-contact-card-issuer",
  "title": "Before you tell a customer to call their bank",
  "description": "Make a card issuer referral useful with verified payment details and a way back to the order. Check what the merchant can resolve before sending the customer away.",
  "summary": "A bank referral needs a purpose, confirmed transaction facts and ownership of the purchase when the customer returns.",
  "searchTitle": "Card Declined: Help Customers Contact Their Issuer With Useful Details",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/credit-card-declines",
    "/company/blog/customer-support-after-card-decline"
  ],
  "sections": [
    {
      "id": "a-reason-to-call",
      "title": "First decide whether the issuer is the right next stop"
    },
    {
      "id": "a-note-the-customer-can-use",
      "title": "Give them a short note they can actually use"
    },
    {
      "id": "keep-a-route-back",
      "title": "Keep a route back to the same order"
    }
  ],
  "sources": [
    {
      "label": "Stripe: The transaction details customers can give their issuer",
      "href": "https://support.stripe.com/questions/decline-code-do-not-honor"
    },
    {
      "label": "Stripe: Issuer information and privacy boundaries",
      "href": "https://docs.stripe.com/declines/card"
    },
    {
      "label": "Stripe: Card currency restrictions and response guidance",
      "href": "https://docs.stripe.com/declines/codes"
    },
    {
      "label": "PCI Security Standards Council: Protect card numbers in messages",
      "href": "https://www.pcisecuritystandards.org/faqs/1085/"
    }
  ]
};
