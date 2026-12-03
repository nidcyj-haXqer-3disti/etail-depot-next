import type { BlogArticle } from "./content";

export const disputeResultHandoffArticle: BlogArticle = {
  "path": "/company/blog/chargeback-decision-order-account-records",
  "title": "The dispute is over. The order may not be.",
  "description": "A chargeback decision, a merchant account credit and a completed order are different records. Connect them before closing the case or carrying out another customer remedy.",
  "summary": "The payment team has a result. Finance has an adjustment. The warehouse still has a replacement to send. Closing a dispute means reconciling all three.",
  "searchTitle": "After a Chargeback Decision: Account Credits and Order Records",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "sections": [
    {
      "id": "read-the-result",
      "title": "Read the result before changing the order"
    },
    {
      "id": "match-the-money",
      "title": "A recovered payment is not another sale"
    },
    {
      "id": "finish-the-customer-work",
      "title": "The customer relationship has its own unfinished work"
    }
  ],
  "relatedPaths": [
    "/company/blog/compare-payment-dispute-fees",
    "/company/blog/chargeback-representment"
  ],
  "sources": [
    {
      "label": "Adyen: A financial reversal and the current dispute stage",
      "href": "https://docs.adyen.com/risk-management/understanding-disputes/dispute-process-and-flow"
    },
    {
      "label": "Cybersource: Adjustments, fees and resolution information",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/reporting/developer/all/rest/reporting/reporting_fields/chargeback.html"
    },
    {
      "label": "Trolleys: Following the case outcome and account adjustment",
      "href": "/services/disputes"
    },
    {
      "label": "Trolleys: Matching merchant account and gateway records",
      "href": "/services/reconciliation"
    }
  ]
};
