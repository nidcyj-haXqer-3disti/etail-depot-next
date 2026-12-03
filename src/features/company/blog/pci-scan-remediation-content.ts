import type { BlogArticle } from "./content";

export const pciScanRemediationArticle: BlogArticle = {
  path: "/company/blog/failed-pci-scan-remediation",
  title: "Your PCI scan failed. Who can actually fix it?",
  description: "A failed PCI scan needs clear ownership, remediation and verified results. Understand what scans, penetration tests and alternative controls actually establish.",
  summary: "The report found a problem. The next question is who can change the affected system, verify the repair and explain what the result does and does not cover.",
  searchTitle: "Failed PCI Scan: Remediation, Retesting and Control Exceptions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-pci-attestation-of-compliance-works", "/company/blog/guest-wifi-payment-network-separation"],
  sections: [
    { id: "understand-the-test", title: "The word “tested” leaves too much unsaid" },
    { id: "give-the-finding-an-owner", title: "A finding needs someone who can change the system" },
    { id: "exceptions-need-substance", title: "An exception needs more than a signature" },
  ],
  sources: [
    { label: "PCI SSC: Approved scans, remediation and provider coordination", href: "https://www.pcisecuritystandards.org/wp-content/uploads/2024/07/PCI_SSC_ASV_Resource_Guide_v12.pdf" },
    { label: "PCI SSC: Penetration testing scope and authorized engagements", href: "https://listings.pcisecuritystandards.org/documents/Penetration-Testing-Guidance-v1_1.pdf" },
    { label: "PCI SSC: Passing scans and evidence of remediation", href: "https://www.pcisecuritystandards.org/faqs/1152/" },
    { label: "PCI SSC: Compensating controls and the customized approach", href: "https://blog.pcisecuritystandards.org/pci-ssc-publishes-new-guidance-on-compensating-controls-and-the-customized-approach" },
    { label: "Trolleys: Shared security and validation responsibilities", href: "/company/legal/security-policy#scope" },
  ],
};
