import type { BlogArticle } from "./content";

export const paymentNetworkBoundaryArticle: BlogArticle = {
  path: "/company/blog/guest-wifi-payment-network-separation",
  title: "The guest Wi-Fi password is not the payment security plan",
  description: "Separate guest access from payment systems and understand which office devices belong in the review. A second network name alone cannot establish effective separation.",
  summary: "The reader works and the guest network has its own name. The business still needs to know which systems can reach checkout and who maintains that boundary.",
  searchTitle: "Guest Wi-Fi, Office Computers and Payment Network Segmentation",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/offline-credit-card-processing", "/company/blog/digital-payment-security"],
  sections: [
    { id: "who-can-reach-checkout", title: "Start with what can reach checkout" },
    { id: "working-is-not-separated", title: "A successful payment proves something different" },
  ],
  sources: [
    { label: "FTC: Separating guest and business network access", href: "https://www.ftc.gov/business-guidance/small-businesses/cybersecurity" },
    { label: "PCI SSC: Connected workstations and effective segmentation", href: "https://www.pcisecuritystandards.org/faqs/1115/" },
    { label: "Adyen: Network design for local and cloud terminal connections", href: "https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/network-configuration" },
  ],
};
