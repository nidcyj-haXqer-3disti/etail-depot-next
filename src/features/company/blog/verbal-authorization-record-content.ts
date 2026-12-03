import type { BlogArticle } from "./content";

export const verbalAuthorizationRecordArticle: BlogArticle = {
  "path": "/company/blog/verbal-authorization-payment-record",
  "title": "An approval over the phone is still unfinished work",
  "description": "A provider-directed verbal authorization needs a traceable order, supported next action and confirmed result. An approval code alone does not establish payment collection.",
  "summary": "Keep the context, responsibility and payment result when an account-supported authorization requires a phone call.",
  "searchTitle": "Verbal Authorization: Keep the Approval and Payment Record Connected",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/card-authorization",
    "/company/blog/payment-capture"
  ],
  "sections": [
    {
      "id": "what-the-call-established",
      "title": "Establish what the call actually approved"
    },
    {
      "id": "approval-and-collection",
      "title": "The approval and the collection remain different events"
    },
    {
      "id": "the-next-person",
      "title": "Leave the next person an action, not just a number"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: Verbal authorization and external authorization are distinct cases",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/processing-info-aa/processing-info-auth-ops-auth-type.html"
    },
    {
      "label": "Cybersource: Processor-specific handling of externally obtained authorizations",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-processing-basic-intro/payments-forced-capture.html"
    },
    {
      "label": "PCI Security Standards Council: Card verification codes after authorization",
      "href": "https://www.pcisecuritystandards.org/faqs/1319/"
    }
  ]
};
