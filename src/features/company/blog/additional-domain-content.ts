import type { BlogArticle } from "./content";

export const additionalDomainArticle: BlogArticle = {
  "path": "/company/blog/add-storefront-domain-payment-account",
  "title": "A second website is not just another address for the same checkout.",
  "description": "Before adding a store domain, confirm the seller, account scope, checkout settings and customer records that should connect behind it.",
  "summary": "A copied storefront can hide a new seller, a new offer or an unregistered wallet domain.",
  "searchTitle": "Adding a Storefront Domain to Your Merchant Account",
  "relatedPaths": [
    "/company/blog/payment-provider-separate-brands",
    "/company/blog/integrate-a-payment-gateway-into-a-website"
  ],
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "same-owner",
      "title": "Start with what the second site actually sells."
    },
    {
      "id": "connection-and-records",
      "title": "Test the new address as a new customer journey."
    }
  ],
  "sources": [
    {
      "label": "Trolleys: Business information and approved account scope",
      "href": "/company/legal/merchant-services#approval"
    },
    {
      "label": "Trolleys: Selling and accepting payments",
      "href": "/company/legal/merchant-services#acceptance"
    },
    {
      "label": "Cybersource: Registering Apple Pay merchant domains",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/apple-pay/developer/all/rest/applepay/applepay-cfg/applepay-cfg-3-opt-on-web/applepay-cfg-3b-opt-on-web-reg-merch-domains.html"
    },
    {
      "label": "Trolleys: Account access and secure instructions",
      "href": "/company/legal/security-policy#account-access"
    }
  ]
};
