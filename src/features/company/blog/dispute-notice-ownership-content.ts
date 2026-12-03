import type { BlogArticle } from "./content";

export const disputeNoticeOwnershipArticle: BlogArticle = {
  path: "/company/blog/chargeback-notice-staff-leave",
  title: "The chargeback deadline does not take leave",
  description: "Keep a dispute moving when the usual employee is away. Confirm who can act, which deadline applies and what to do when the notice leaves a question unanswered.",
  summary: "Three people have read the notice. None has accepted the case. A reliable handoff connects responsibility, access and the time left to respond.",
  searchTitle: "Chargeback Notices During Staff Leave: Ownership and Deadlines",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/chargeback-representment", "/company/blog/disputes-after-changing-payment-processors"],
  sections: [
    { id: "someone-accepts-the-case", title: "A shared inbox still needs a person" },
    { id: "agree-on-the-clock", title: "Write down the deadline both offices mean" },
    { id: "missing-documents", title: "An incomplete notice needs an active question" },
    { id: "keep-the-work-visible", title: "The next review cannot be the only way a case moves" },
  ],
  sources: [
    { label: "Cybersource: Case records, associated documents and response dates", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/developer/all/rest/reporting/reporting_fields/chargeback.html" },
    { label: "Stripe: Inquiries, claim documents and formal response submission", href: "https://docs.stripe.com/disputes/responding" },
    { label: "NIST: Clock changes and daylight saving time", href: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst" },
    { label: "Visa: Working with the acquirer or processor on a dispute", href: "https://www.visa.com/en-us/support/business/dispute-resolution" },
    { label: "Trolleys: Dispute responsibilities and the required channel", href: "/company/legal/merchant-services#refunds-disputes" },
    { label: "Trolleys: Authorized account access", href: "/company/legal/security-policy#account-access" },
  ],
};
