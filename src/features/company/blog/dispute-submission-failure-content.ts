import type { BlogArticle } from "./content";

export const disputeSubmissionFailureArticle: BlogArticle = {
  path: "/company/blog/chargeback-evidence-upload-submission-failure",
  title: "The attachment failed. The deadline did not move.",
  description: "When chargeback evidence will not upload, establish what the provider received, preserve the error and get instructions for the actual case before its deadline.",
  summary: "The documents are ready, but the response is still a draft. What to establish when an upload fails, a submission is uncertain or the missing record arrives later.",
  searchTitle: "Chargeback Evidence Upload Failed: Submission and Follow Up",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/chargeback-representment", "/company/blog/chargeback-notice-staff-leave"],
  sections: [
    { id: "find-the-unfinished-step", title: "Find the step that did not finish" },
    { id: "ask-a-question-that-can-be-answered", title: "Make the support question specific" },
    { id: "when-the-record-arrives-later", title: "When the missing record arrives later" },
  ],
  sources: [
    { label: "Stripe: Evidence format, readability and submission errors", href: "https://docs.stripe.com/disputes/best-practices" },
    { label: "Shopify: Saved evidence, final submission and later changes", href: "https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin" },
    { label: "Adyen: Response stages and restricted supporting material", href: "https://docs.adyen.com/risk-management/manage-disputes/" },
    { label: "Cybersource: Case references and the response deadline", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/developer/all/rest/reporting/reporting_fields/chargeback.html" },
    { label: "Trolleys: Dispute response and account support", href: "/services/disputes" },
  ],
};
