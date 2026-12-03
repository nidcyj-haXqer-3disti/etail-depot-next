import type { BlogArticle } from "./content";

export const pciEvidenceContinuityArticle: BlogArticle = {
  path: "/company/blog/pci-evidence-store-deadlines-ongoing-work",
  title: "The next PCI review should not start with an inbox search",
  description: "Keep PCI evidence tied to actual stores, systems and completed work. Plan assessment deadlines and ongoing costs without rebuilding the history every year.",
  summary: "A folder of reports does not tell the next manager what is current or what remains due. Connect each result to its store, responsible person and next review.",
  searchTitle: "PCI Evidence, Multiple Store Deadlines and Ongoing Compliance Costs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-pci-attestation-of-compliance-works", "/company/blog/business-sale-merchant-account"],
  sections: [
    { id: "evidence-with-context", title: "Keep the result attached to the work" },
    { id: "several-stores-one-view", title: "Several stores need one reliable view of the work" },
    { id: "cost-of-completing-the-work", title: "Budget for the result behind the document" },
  ],
  sources: [
    { label: "PCI SSC: Maintaining useful evidence of security controls", href: "https://listings.pcisecuritystandards.org/documents/PCI_DSS_V2.0_Best_Practices_for_Maintaining_PCI_DSS_Compliance.pdf" },
    { label: "PCI SSC: Continuing security work and compliance program responsibilities", href: "https://blog.pcisecuritystandards.org/update-to-maintaining-compliance-information-supplement" },
    { label: "PCI SSC: Evaluating significant changes to the payment environment", href: "https://www.pcisecuritystandards.org/faqs/1317/" },
    { label: "Trolleys: Systems, scope and security documentation", href: "/company/legal/security-policy" },
  ],
};
