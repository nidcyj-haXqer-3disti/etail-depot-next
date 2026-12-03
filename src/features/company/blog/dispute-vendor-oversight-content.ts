import type { BlogArticle } from "./content";

export const disputeVendorOversightArticle: BlogArticle = {
  path: "/company/blog/outsourced-chargeback-response-review",
  title: "Who approved the story your chargeback vendor sent?",
  description: "Before outsourcing chargeback responses, establish who checks the facts, controls submission and retains the evidence. A recovery report cannot show whether the right story was sent.",
  summary: "An outside service can assemble the response. Your business still knows what was sold, delivered or promised. Keep those facts connected before a case is submitted.",
  searchTitle: "Outsourcing Chargeback Responses: Evidence Review and Accountability",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/chargeback-representment", "/company/blog/chargeback-notice-staff-leave"],
  sections: [
    { id: "what-the-service-can-see", title: "The service can only use the facts it receives" },
    { id: "before-the-response-leaves", title: "Decide who can send the response before one is due" },
    { id: "review-the-work-you-bought", title: "Review the work as well as the recovered amount" },
  ],
  sources: [
    { label: "Stripe: Automated evidence and the merchant's responsibility for its accuracy", href: "https://docs.stripe.com/disputes/smart-disputes" },
    { label: "Stripe: Final submission and subsequent case records", href: "https://docs.stripe.com/disputes/responding" },
    { label: "PCI Security Standards Council: Responsibilities when payment processing is outsourced", href: "https://www.pcisecuritystandards.org/faqs/does-pci-dss-apply-to-merchants-who-outsource-all-payment-processing-operations-and-never-store-process-or-transmit-cardholder-data/" },
    { label: "Visa: Case guidance from the acquirer or processor", href: "https://www.visa.com/en-us/support/business/dispute-resolution" },
    { label: "Trolleys: Dispute response and account adjustments", href: "/services/disputes" },
  ],
};
