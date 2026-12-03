import type { BlogArticle } from "./content";

export const agentMerchantReadinessArticle: BlogArticle = {
  "path": "/company/blog/accept-ai-shopping-orders-provider-readiness",
  "title": "Before an AI buys from you, settle the offer",
  "description": "AI shopping readiness starts with a specific purchase, supported payment route and clear business limits. Ask what your account can actually accept before opening a new channel.",
  "summary": "A demonstration can sell a simple item. The merchant needs to know whether the same connection can handle its delivery area, approval conditions and unfinished orders.",
  "searchTitle": "Accepting AI Shopping Orders: Merchant and Provider Readiness",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/shopping-agent-access-private-prices",
    "/company/blog/return-terms-before-purchase"
  ],
  "sections": [
    {
      "id": "one-real-offer",
      "title": "Begin with an offer you can fulfill"
    },
    {
      "id": "what-is-actually-supported",
      "title": "Ask about this purchase and this account"
    },
    {
      "id": "the-order-you-would-decline",
      "title": "Include the sale you should not accept"
    }
  ],
  "sources": [
    {
      "label": "AP2: Responsibilities in an agent payment implementation",
      "href": "https://ap2-protocol.org/ap2/implementation_considerations/"
    },
    {
      "label": "Visa: Trusted Agent Protocol merchant specifications",
      "href": "https://developer.visa.com/docs/trusted-agent-protocol/trusted-agent-protocol-specifications"
    },
    {
      "label": "Trolleys: Approved account activity and material changes",
      "href": "/company/legal/merchant-services#approval"
    },
    {
      "label": "Trolleys: Selling and accepting payments",
      "href": "/company/legal/merchant-services#acceptance"
    }
  ]
};
