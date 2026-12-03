import type { BlogArticle } from "./content";

export const invalidPaymentAmountArticle: BlogArticle = {
  "path": "/company/blog/invalid-payment-amount-checkout",
  "title": "When the payment problem is the amount your store sent",
  "description": "An invalid amount can be a checkout calculation problem or a transaction limit. Check the request before asking the customer to change cards.",
  "summary": "A reasonable price on screen can reach the gateway incorrectly. Repair the amount while preserving the customer’s agreed purchase.",
  "searchTitle": "Invalid Payment Amounts: Check Your Checkout Before the Customer’s Card",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/credit-card-declines",
    "/company/blog/payment-api-retries"
  ],
  "sections": [
    {
      "id": "screen-and-request",
      "title": "The price on the screen is not the whole payment request"
    },
    {
      "id": "own-the-correction",
      "title": "Correct the order logic without changing the bargain"
    },
    {
      "id": "return-to-the-purchase",
      "title": "Bring the customer back to the purchase they made"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: Total amount format and processor-specific limits",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-amount-details-total-amount.html"
    },
    {
      "label": "Stripe: Currency units and amount limits",
      "href": "https://docs.stripe.com/currencies"
    },
    {
      "label": "Stripe: Invalid amount and other decline guidance",
      "href": "https://docs.stripe.com/declines/codes"
    },
    {
      "label": "Python: Binary approximation and decimal arithmetic",
      "href": "https://docs.python.org/3/library/decimal.html"
    }
  ]
};
