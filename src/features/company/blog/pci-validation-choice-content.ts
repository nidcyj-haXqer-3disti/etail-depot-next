import type { BlogArticle } from "./content";

export const pciValidationChoiceArticle: BlogArticle = {
  path: "/company/blog/pci-questionnaire-payment-channels",
  title: "Your PCI questionnaire needs to match the way you actually sell",
  description: "Choose a PCI validation route around the real payment setup, including additional channels. Understand who sets reporting requirements and why the shortest questionnaire may not fit.",
  summary: "The store uses hosted checkout. Staff also take an occasional payment another way. Both belong in the conversation before anyone selects the PCI form.",
  searchTitle: "Choosing a PCI SAQ for Your Merchant Payment Channels",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-pci-attestation-of-compliance-works", "/company/blog/hosted-payment-pages"],
  sections: [
    { id: "describe-the-selling", title: "Describe the selling before choosing the form" },
    { id: "confirm-the-recipient", title: "The standard and the reporting program have different jobs" },
    { id: "include-the-other-channel", title: "An occasional channel is still a payment channel" },
  ],
  sources: [
    { label: "PCI SSC: SAQ eligibility depends on the actual environment", href: "https://www.pcisecuritystandards.org/faqs/1443/" },
    { label: "PCI SSC: Who manages compliance programs and receives reports", href: "https://www.pcisecuritystandards.org/faqs/1125/" },
    { label: "PCI SSC: Roles of the accepting entity and assessor", href: "https://www.pcisecuritystandards.org/faqs/1473/" },
    { label: "PCI SSC: Using SAQ criteria for assessment applicability", href: "https://www.pcisecuritystandards.org/faqs/1331/" },
    { label: "PCI SSC: Multiple payment channels and questionnaires", href: "https://www.pcisecuritystandards.org/faqs/1082/" },
    { label: "PCI SSC: Embedded checkout and SAQ A script criteria", href: "https://www.pcisecuritystandards.org/faqs/1588/" },
  ],
};
