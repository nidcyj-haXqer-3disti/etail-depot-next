import type { BlogArticle } from "./content";

export const achCorporateDebitBlockArticle: BlogArticle = {
  "path": "/company/blog/business-customer-ach-debit-block",
  "title": "Your customer approved the payment. Their bank did not.",
  "description": "A business customer can authorize an ACH payment while a bank debit block prevents collection. Confirm the correct originator details before arranging another attempt.",
  "summary": "The invoice is approved and the customer has money in the bank. A missing instruction to the bank can still stop the payment. Resolve the gap without asking the customer to remove their safeguards.",
  "searchTitle": "Business ACH debit blocks: when an approved payment is returned",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ach-business-buyer-payer-authority",
    "/company/blog/ach-rejection-codes"
  ],
  "sections": [
    {
      "id": "two-approvals",
      "title": "The customer and the bank are answering different questions"
    },
    {
      "id": "correct-identity",
      "title": "Give the bank the identity that actually travels with the payment"
    },
    {
      "id": "returned-payment",
      "title": "Opening the gate does not bring back the returned payment"
    },
    {
      "id": "next-invoice",
      "title": "Make the first collection easier for the next customer"
    }
  ],
  "sources": [
    {
      "label": "Chase: Business ACH debit block and account eligibility",
      "href": "https://www.chase.com/business/support/banking/fraud-security-services"
    },
    {
      "label": "Chase: Digital Services Agreement, ACH Debit Block Service",
      "href": "https://www.chase.com/content/dam/legal-agreements/library/en/dsa_la/versions/dsa_la.pdf"
    },
    {
      "label": "Nacha: Limits on reinitiating returned debits",
      "href": "https://www.nacha.org/rules/ach-network-risk-and-enforcement-topics"
    },
    {
      "label": "Trolleys: ACH processing and account conditions",
      "href": "/services/ach-payments"
    }
  ]
};
