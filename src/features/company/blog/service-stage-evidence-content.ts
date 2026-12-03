import type { BlogArticle } from "./content";

export const serviceStageEvidenceArticle: BlogArticle = {
  path: "/company/blog/service-milestone-chargeback-evidence",
  title: "The project file is full. Which work does this charge cover?",
  description: "A service dispute may concern one stage, one change or one charge. Connect the agreed work, completion record and payment before treating the whole project as evidence.",
  summary: "A signed project agreement can sit beside a disputed installation charge without establishing that installation finished. Follow the specific work and amount under review.",
  searchTitle: "Service Milestone Chargebacks: Work Orders, Completion and Price Changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/contract-invoices", "/company/blog/payment-after-installation"],
  sections: [
    { id: "locate-the-disputed-stage", title: "Locate the stage behind the payment" },
    { id: "read-the-completion-record", title: "Read what the completion record actually says" },
    { id: "explain-the-agreed-change", title: "A changed price needs the agreement behind it" },
  ],
  sources: [
    { label: "Stripe: Service records and partially received services", href: "https://docs.stripe.com/disputes/categories" },
    { label: "Visa: Customer acknowledgment and case specific guidance", href: "https://www.visa.com/en-us/support/business/dispute-resolution" },
    { label: "Cybersource: Case amount, reason and response date definitions", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/developer/all/rest/reporting/reporting_fields/chargeback.html" },
    { label: "Stripe: Understanding the complaint and selecting a response", href: "https://docs.stripe.com/disputes/responding" },
    { label: "Trolleys: Service completion and dispute support", href: "/services/disputes#evidence" },
  ],
};
