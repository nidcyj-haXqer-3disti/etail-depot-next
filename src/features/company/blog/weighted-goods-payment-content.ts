import type { BlogArticle } from "./content";

export const weightedGoodsPaymentArticle: BlogArticle = {
  "path": "/company/blog/weighted-goods-final-payment",
  "title": "When the final weight changes the bill",
  "description": "Weighted goods can change an order total after checkout. Connect the agreed price, final quantity and supported payment action before collecting a different amount.",
  "summary": "A revised order, an increased authorization and a declined increase are different decisions. Keep the final bill understandable.",
  "searchTitle": "Weighted Goods Payments: Final Amounts and Declined Increases",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-capture",
    "/company/blog/payment-api-retries"
  ],
  "sections": [
    {
      "id": "agree-the-variable-price",
      "title": "The estimate should explain how it can change"
    },
    {
      "id": "the-approved-amount",
      "title": "The scale cannot increase an authorization"
    },
    {
      "id": "the-increase-was-declined",
      "title": "If the increase is declined, keep the smaller approval separate"
    }
  ],
  "sources": [
    {
      "label": "Trolleys: Customer agreement and the correct payment amount",
      "href": "/company/legal/merchant-services#acceptance"
    },
    {
      "label": "Visa: Genuine estimates and customer disclosure",
      "href": "https://usa.visa.com/content/dam/VCOM/regional/na/us/support-legal/documents/authorization-and-reversal-processing-best-practices-for-merchants.pdf"
    },
    {
      "label": "Adyen: Authorization adjustment availability",
      "href": "https://docs.adyen.com/online-payments/adjust-authorisation"
    },
    {
      "label": "Stripe: Declined incremental authorization behavior",
      "href": "https://docs.stripe.com/api/payment_intents/increment_authorization"
    }
  ]
};
