import type { BlogArticle } from "./content";

export const agentStoreAccessArticle: BlogArticle = {
  "path": "/company/blog/shopping-agent-access-private-prices",
  "title": "The shopping agent is recognized. What should it see?",
  "description": "Recognizing a shopping agent does not give it every customer’s prices, order history or payment data. Keep access tied to the buyer and the task.",
  "summary": "A trusted agent asks for a customer’s trade price. The store still has to establish whose account it represents and what that account may see.",
  "searchTitle": "AI Shopping Agent Access: Private Prices and Customer Data",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/preserve-agreed-price-payment-recovery",
    "/company/blog/card-data-flow-changing-pci-scope"
  ],
  "sections": [
    {
      "id": "a-recognized-visitor",
      "title": "Recognition opens a conversation"
    },
    {
      "id": "the-price-belongs-to-a-buyer",
      "title": "A private price belongs to a particular relationship"
    },
    {
      "id": "only-the-needed-information",
      "title": "Give the task an answer, not the whole account"
    }
  ],
  "sources": [
    {
      "label": "Visa: Trusted Agent Protocol merchant specifications",
      "href": "https://developer.visa.com/docs/trusted-agent-protocol/trusted-agent-protocol-specifications"
    },
    {
      "label": "OWASP: Authorization and access checks",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "label": "AP2: Security and privacy considerations",
      "href": "https://ap2-protocol.org/ap2/security_and_privacy_considerations/"
    },
    {
      "label": "Trolleys: Account access and merchant information",
      "href": "/company/legal/merchant-services#information"
    }
  ]
};
