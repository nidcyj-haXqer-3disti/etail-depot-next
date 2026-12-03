import type { BlogArticle } from "./content";

export const installationCaptureArticle: BlogArticle = {
  "path": "/company/blog/payment-after-installation",
  "title": "Pay after installation needs more than a checkbox.",
  "description": "Delayed billing must fit the account, the customer promise and proof that the work is complete. A closed visit is not always a completed installation.",
  "summary": "Agree the capture arrangement before promising payment after installation, and keep schedule changes connected to the payment plan.",
  "searchTitle": "Payment After Installation: Capture Timing and Completed Work",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-capture",
    "/company/blog/card-authorization"
  ],
  "sections": [
    {
      "id": "check-the-promise-first",
      "title": "Agree the billing model before advertising it"
    },
    {
      "id": "define-completed-work",
      "title": "A closed work order needs a meaning"
    },
    {
      "id": "a-delay-needs-two-updates",
      "title": "Moving the appointment also changes the payment plan"
    }
  ],
  "sources": [
    {
      "label": "Trolleys: Approved payment and fulfillment arrangements",
      "href": "/company/legal/merchant-services#acceptance"
    },
    {
      "label": "Adyen: Authorization types, availability and expiry",
      "href": "https://docs.adyen.com/online-payments/adjust-authorisation"
    },
    {
      "label": "Visa: Evidence of completed services",
      "href": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf"
    }
  ]
};
