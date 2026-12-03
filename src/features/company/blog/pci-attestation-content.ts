import type { BlogArticle } from "./content";

/** Unpublished archive G0688, adapted around what PCI evidence means for an actual checkout. */
export const pciAttestationArticle: BlogArticle = {
  path: "/company/blog/how-pci-attestation-of-compliance-works",
  title: "The PCI document arrived. What does it cover?",
  description: "A provider’s PCI Attestation of Compliance must cover the service you use. Its scope, assessment date and shared responsibilities matter more than the signature alone.",
  summary: "A signed document can be genuine and still cover a different service from the one you use. Read the scope before treating your checkout review as finished.",
  searchTitle: "PCI Attestation of Compliance: what an AOC covers",
  relatedPaths: ["/company/blog/credit-card-vaulting", "/company/blog/data-masking-vs-encryption"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "PCI SSC: Provider evidence and the division of PCI responsibilities", href: "https://www.pcisecuritystandards.org/faqs/1576/" },
    { label: "PCI SSC: Checking a Qualified Security Assessor’s status", href: "https://www.pcisecuritystandards.org/assessors_and_solutions/qualified_security_assessors/" },
    { label: "PCI SSC: Official validation forms, not unofficial certificates", href: "https://www.pcisecuritystandards.org/faqs/1220/" },
    { label: "PCI SSC: Evidence for a third-party service provider’s actual services", href: "https://www.pcisecuritystandards.org/faqs/1065/" },
    { label: "PCI SSC: Assessment completion dates and later signatures", href: "https://www.pcisecuritystandards.org/faqs/1583/" },
    { label: "PCI SSC: Choosing an eligible self-assessment route", href: "https://www.pcisecuritystandards.org/faqs/1443/" },
    { label: "PCI SSC: Merchant responsibilities when outsourcing payments", href: "https://www.pcisecuritystandards.org/faqs/does-pci-dss-apply-to-merchants-who-outsource-all-payment-processing-operations-and-never-store-process-or-transmit-cardholder-data/" },
  ],
};
