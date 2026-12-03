import type { BlogArticle } from "./content";

export const paymentIncidentLearningArticle: BlogArticle = {
  "path": "/company/blog/payment-incident-timeline-lessons",
  "title": "The incident ended. Did anything actually change?",
  "description": "Turn a payment security incident or near miss into a useful change. Keep an honest timeline, verify vendor actions and rehearse the decision staff will face next.",
  "summary": "Closing support tickets is not the same as learning from an incident. A useful review connects the evidence to changes with owners and a way to check them.",
  "searchTitle": "Payment Incident Timelines, Vendor Actions and Lessons Learned",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/payment-incident-version-timeline-network-evidence",
    "/company/blog/payment-issue-multiple-vendors"
  ],
  "sections": [
    {
      "id": "keep-the-sequence-honest",
      "title": "Keep the sequence honest"
    },
    {
      "id": "record-the-vendor-result",
      "title": "A vendor’s completed ticket is not your completed recovery"
    },
    {
      "id": "change-the-next-decision",
      "title": "Change the next decision, not just the training slide"
    }
  ],
  "sources": [
    {
      "label": "NIST: Incident response, recovery and continuous improvement",
      "href": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
    },
    {
      "label": "FTC: Preserving evidence and verifying service provider repairs",
      "href": "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business"
    },
    {
      "label": "OpenTelemetry: Event time and observation time",
      "href": "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
    },
    {
      "label": "Trolleys: Service responsibilities",
      "href": "/company/legal/merchant-services#service-commitments"
    }
  ]
};
