import type { BlogArticle } from "./content";

export const receiptEmailDataArticle: BlogArticle = {
  "path": "/company/blog/payment-receipt-email-customer-data",
  "title": "The receipt should explain the purchase, not expose the customer",
  "description": "A payment receipt should make the purchase easy to recognize. Review the data, delivery address and attachments before a customer record becomes an email.",
  "summary": "An email receipt is a customer document. Treating it as a copy of the internal payment record sends more than the buyer needs.",
  "searchTitle": "Payment Receipt Emails: Useful Details Without Unnecessary Customer Data",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/invoice-vs-receipt",
    "/company/blog/storing-card-information"
  ],
  "sections": [
    {
      "id": "recognize-the-purchase",
      "title": "Give the buyer a record they can recognize"
    },
    {
      "id": "template-and-destination",
      "title": "The template and the destination are separate decisions"
    },
    {
      "id": "after-the-email-leaves",
      "title": "The receipt keeps traveling after you send it"
    }
  ],
  "sources": [
    { "label": "Visa: Transaction receipt content and electronic delivery", "href": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf" },
    {
      "label": "FTC: Collecting, sharing and retaining necessary customer information",
      "href": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"
    },
    {
      "label": "PCI SSC: Masking displayed card numbers and protecting stored data",
      "href": "https://www.pcisecuritystandards.org/faqs/1146/"
    },
    {
      "label": "PCI SSC: Security codes are not retained for later payments",
      "href": "https://www.pcisecuritystandards.org/faqs/1280/"
    }
  ]
};
