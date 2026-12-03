import type { BlogArticle } from "./content";

export const captureOverrideAuthorityArticle: BlogArticle = {
  "path": "/company/blog/payment-capture-override-authority",
  "title": "Who gets to override a capture hold?",
  "description": "A packed order and an approaching collection do not settle a payment hold. Give each exception a reason, an authorized owner and a record of what was approved.",
  "summary": "Separate permission to release goods from permission to collect money, including work delegated to a fulfillment partner.",
  "searchTitle": "Payment Capture Overrides: Staff Authority and Fulfillment Access",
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
      "id": "name-the-hold",
      "title": "The reason matters more than the seniority"
    },
    {
      "id": "permission-follows-responsibility",
      "title": "The fulfillment partner does not need every financial control"
    },
    {
      "id": "one-exception-not-a-new-rule",
      "title": "One exception should not rewrite the policy"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: Capture eligibility and review status",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html"
    },
    {
      "label": "Shopify: Separate fulfillment and capture permissions",
      "href": "https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions"
    }
  ]
};
