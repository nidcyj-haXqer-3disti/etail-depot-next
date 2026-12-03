import type { BlogArticle } from "./content";

export const checkoutDependencyOwnershipArticle: BlogArticle = {
  path: "/company/blog/custom-checkout-dependencies-support-ownership",
  title: "Who can fix checkout when every supplier says it is working?",
  description: "A payment problem can sit between the store, hosting, gateway and order systems. Give each connection an owner who can investigate and act.",
  summary: "A list of suppliers cannot tell you who can restore a purchase. Map what checkout needs, what each failure means and who has the access to resolve it.",
  searchTitle: "Custom Checkout Dependencies and Payment Support Ownership",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-health-checks-without-charges", "/company/blog/checkout-launch-support-first-orders"],
  sections: [
    { id: "follow-one-purchase", title: "Follow a purchase rather than a supplier list" },
    { id: "name-the-person-who-can-act", title: "An owner needs the authority to act" },
    { id: "agree-the-failure-behavior", title: "Decide what the customer can do when a connection fails" },
    { id: "keep-the-map-current", title: "Make the next change update the record" },
  ],
  sources: [
    { label: "Google SRE: Production responsibility and service dependencies", href: "https://sre.google/sre-book/evolving-sre-engagement-model/" },
    { label: "Visa Acceptance: Unified Checkout browser security and method requirements", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/configuration/security-recommendations/security-recommendations/" },
    { label: "OWASP: Secret access, ownership and lifecycle management", href: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
  ],
};
