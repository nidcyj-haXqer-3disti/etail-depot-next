import type { BlogArticle } from "./content";

export const bulkRefundReviewArticle: BlogArticle = {
  "path": "/company/blog/bulk-refund-file-review",
  "title": "The refund total is right. The customer list may not be.",
  "description": "A bulk refund total can hide duplicate requests and missing customers. Review the approved cases, individual results and unresolved payments before calling the run complete.",
  "summary": "Twenty rows and the right total do not establish twenty correct refunds. Follow the approved customer remedies through the result of each payment.",
  "searchTitle": "Bulk Refund Checks: Duplicate Entries and Individual Results",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/partial-refunds",
    "/company/blog/product-recall-refund-funding"
  ],
  "sections": [
    {
      "id": "approve-the-refunds",
      "title": "Approve the list, not just the total"
    },
    {
      "id": "read-the-result",
      "title": "A finished file is not twenty finished refunds"
    },
    {
      "id": "finish-the-customer-case",
      "title": "Bring the answer back to the customer’s case"
    }
  ],
  "sources": [
    {
      "label": "Cybersource: Batch file validation, duplicate-file holds and processing status",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/batch/user/all/so/batch-upload.html"
    },
    {
      "label": "Cybersource: Individual transaction response files",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/batch/user/all/so/batch-upload/batch-results-txns-response.html"
    },
    {
      "label": "Cybersource: Verify uncertain refunds before retrying",
      "href": "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/timeouts-intro.html"
    },
    {
      "label": "Trolleys: Refund actions and account permissions",
      "href": "/services/refunds"
    }
  ]
};
