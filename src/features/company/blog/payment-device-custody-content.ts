import type { BlogArticle } from "./content";

export const paymentDeviceCustodyArticle: BlogArticle = {
  path: "/company/blog/payment-terminal-inspection-custody",
  title: "Would your team notice a different card reader?",
  description: "Payment terminal security depends on recognizing the right device and controlling who handles it. Follow the reader through delivery, repair, storage and a missing-device report.",
  summary: "The card reader is familiar enough to become invisible. A useful inspection begins with knowing which device belongs there and who is allowed to change it.",
  searchTitle: "Payment Terminal Inspection, Replacement and Device Custody",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/pos-vs-card-readers", "/company/blog/digital-payment-security"],
  sections: [
    { id: "recognize-the-device", title: "A serial number needs a location and a history" },
    { id: "verify-the-handoff", title: "A delivery or repair visit is also an access request" },
    { id: "between-selling-days", title: "The reader still matters when the counter is closed" },
  ],
  sources: [
    { label: "Adyen: Terminal assignment and configuration during reassignment", href: "https://docs.adyen.com/point-of-sale/managing-terminals/assign-terminals" },
    { label: "Visa: Preserving physical devices and incident evidence", href: "https://www.visa.com/vcom-assets/content/dam/VCOM/download/merchants/cisp-what-to-do-if-compromised.pdf" },
    { label: "PCI SSC: Physical device security and which equipment it covers", href: "https://www.pcisecuritystandards.org/faqs/1281/" },
    { label: "Adyen: Terminal inspection, authorized servicing and missing devices", href: "https://docs.adyen.com/point-of-sale/managing-terminals/security-inspection" },
    { label: "Oracle: Inventory, monitored storage and terminal security", href: "https://docs.oracle.com/en/industries/oracle-payment-cloud/latest/opcsc/t_terminal_secure.html" },
    { label: "FTC: Physical security and business equipment inventories", href: "https://www.ftc.gov/business-guidance/small-businesses/cybersecurity" },
  ],
};
