import type { BlogArticle } from "./content";

export const checkoutMeasurementDataArticle: BlogArticle = {
  "path": "/company/blog/checkout-analytics-session-recording-data",
  "title": "You can measure checkout without remembering everything",
  "description": "Checkout measurement should answer a business question without copying the customer’s details. Review event fields, URLs, session recordings and the limits of masking.",
  "summary": "An address error can be useful evidence without retaining the address. Decide what the measurement needs before a small checkout investigation becomes a larger customer record.",
  "searchTitle": "Keeping Customer Data Out of Checkout Analytics and Session Recordings",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-analytics",
    "/company/blog/checkout-scripts-browser-extension-permissions"
  ],
  "sections": [
    {
      "id": "measure-the-question",
      "title": "Measure the difficulty without collecting the answer typed into the field"
    },
    {
      "id": "review-the-whole-recording",
      "title": "Review what the recording sees after the customer finishes typing"
    },
    {
      "id": "filters-have-boundaries",
      "title": "A filter helps only along the path it actually covers"
    },
    {
      "id": "keep-the-review-with-the-change",
      "title": "Keep the measurement review with the checkout change"
    }
  ],
  "sources": [
    {
      "label": "Google Analytics: Personal information in URLs, titles and event fields",
      "href": "https://support.google.com/analytics/answer/6366371"
    },
    {
      "label": "Google Analytics: Data redaction behavior and collection paths it does not cover",
      "href": "https://support.google.com/analytics/answer/13544947"
    },
    {
      "label": "Microsoft Clarity: Masking modes, page content and existing recordings",
      "href": "https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking"
    }
  ]
};
