import type { BlogArticle } from "./content";

export const customerFeePurposeArticle: BlogArticle = {
  "path": "/company/blog/convenience-fee-vs-card-surcharge",
  "title": "Calling it a convenience fee does not make it one",
  "description": "A checkout fee needs a permitted purpose and working payment rules. Distinguish convenience fees from card surcharges before adding a new line to the customer’s bill.",
  "summary": "The field in the checkout editor accepts any label. The payment rules still depend on why the fee is charged, who pays it and how the transaction works.",
  "searchTitle": "Convenience Fee vs. Card Surcharge: What Merchants Need to Distinguish",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/credit-cards-vs-debit-cards",
    "/company/blog/merchant-discount-rate"
  ],
  "sections": [
    {
      "id": "what-triggers-fee",
      "title": "Start with what triggers the fee"
    },
    {
      "id": "more-than-label",
      "title": "The implementation is larger than the label"
    },
    {
      "id": "commercial-result",
      "title": "Measure the sale that remains"
    }
  ],
  "sources": [
    {
      "label": "Visa: Convenience fees and separate service-fee programs",
      "href": "https://www.visa.com/en-us/support/visa-rules"
    },
    {
      "label": "Visa: U.S. convenience-fee eligibility and restrictions",
      "href": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf"
    },
    {
      "label": "Visa: U.S. credit surcharge requirements",
      "href": "https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf"
    },
    {
      "label": "Mastercard: U.S. surcharge conditions and disclosures",
      "href": "https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html"
    }
  ]
};
