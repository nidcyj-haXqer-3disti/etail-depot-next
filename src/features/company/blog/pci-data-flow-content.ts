import type { BlogArticle } from "./content";

export const pciDataFlowArticle: BlogArticle = {
  path: "/company/blog/card-data-flow-changing-pci-scope",
  title: "Your payment diagram ends too early",
  description: "Trace card data beyond the checkout screen and keep the map useful when stores, support tools and suppliers change. Separate payment references from sensitive data and identify who controls each path.",
  summary: "The checkout can look unchanged while the business adds a new export, support connection or way to take payment. A useful map follows the work that happens around the sale.",
  searchTitle: "Card Data Flow Diagrams and Changes to Merchant PCI Scope",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/guest-wifi-payment-network-separation", "/company/blog/storing-card-information"],
  sections: [
    { id: "follow-the-information", title: "Name what moves, not just where it goes" },
    { id: "include-the-ordinary-work", title: "Walk the map with the people doing the work" },
    { id: "review-the-next-change", title: "Give the next change a place in the review" },
  ],
  sources: [
    { label: "PCI SSC: Scoping principles, connected systems and continuing accuracy", href: "https://www.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1.pdf" },
    { label: "PCI SSC: Office workstations and verified segmentation", href: "https://www.pcisecuritystandards.org/faqs/1115/" },
    { label: "PCI SSC: Card information arriving through unintended channels", href: "https://www.pcisecuritystandards.org/faqs/1157/" },
    { label: "PCI SSC: Masking displayed card numbers and underlying storage", href: "https://www.pcisecuritystandards.org/faqs/1146/" },
    { label: "PCI SSC: Oversight and responsibilities across service providers", href: "https://www.pcisecuritystandards.org/faqs/1312/" },
  ],
};
