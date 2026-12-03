import type { BlogArticle } from "./content";

export const agentPurchaseAuthorityArticle: BlogArticle = {
  "path": "/company/blog/ai-shopping-agent-purchase-authority",
  "title": "Did the customer authorize the agent to buy?",
  "description": "An AI shopping order needs authority for the particular purchase. Separate customer approval, payment authorization, terms acceptance and restricted product checks.",
  "summary": "The customer asked for a comparison. The agent placed an order. Find the permission that connects the person to this purchase before the goods leave.",
  "searchTitle": "AI Shopping Agent Purchase Authority, Human Approval and Terms",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/business-purchase-order-buyer-verification",
    "/company/blog/card-authorization"
  ],
  "sections": [
    {
      "id": "permission-for-this-purchase",
      "title": "Find the permission for this purchase"
    },
    {
      "id": "a-human-decision",
      "title": "Make the human approval a decision worth making"
    },
    {
      "id": "terms-and-authority",
      "title": "A terms acknowledgment still needs an authorized customer behind it"
    },
    {
      "id": "restricted-purchases",
      "title": "Delegation does not establish eligibility for a restricted purchase"
    }
  ],
  "sources": [
    {
      "label": "Mastercard: Registered agents and verifiable customer intent in Agent Pay",
      "href": "https://www.mastercard.com/content/mccom/global/en/business/artificial-intelligence/mastercard-agent-pay.html"
    },
    {
      "label": "AP2: Checkout and Payment Mandates in the current specification",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md"
    },
    {
      "label": "Visa: Consumer approval and restricted uses in Intelligent Commerce",
      "href": "https://developer.visa.com/docs/visa-intelligent-commerce/production-readiness"
    },
    {
      "label": "US Code: Electronic agents and legally attributable actions, 15 USC 7001(h)",
      "href": "https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap96-subchapI-sec7001.htm"
    },
    {
      "label": "FDA: Tobacco age restrictions and retailer verification",
      "href": "https://www.fda.gov/tobacco-products/retail-sales-tobacco-products/tobacco-21"
    },
    {
      "label": "Trolleys: Approved account scope and restricted activities",
      "href": "/company/legal/acceptable-use#review"
    }
  ]
};
