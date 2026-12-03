import type { BlogArticle } from "./content";

export const paymentIncidentAuthorityArticle: BlogArticle = {
  path: "/company/blog/payment-security-incident-response-authority",
  title: "Everyone is investigating. Who is allowed to stop checkout?",
  description: "A payment security incident needs clear authority as well as technical help. Connect the merchant, account provider and web team before a decision falls between them.",
  summary: "Several suppliers can be investigating while the store waits for a decision. Give the response a responsible lead, trusted contacts and an agreed way to act across affected accounts.",
  searchTitle: "Payment Security Incident Response: Merchant Roles and Contacts",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/verify-payment-support-calls-remote-access", "/company/blog/payment-incident-version-timeline-network-evidence"],
  sections: [
    { id: "authority-to-act", title: "The response lead needs authority, not every password" },
    { id: "reach-the-right-people", title: "A contact list should work when the usual inbox does not" },
    { id: "rehearse-the-decisions", title: "Practice the point where someone has to decide" },
  ],
  sources: [
    { label: "NIST: Incident response roles and authority", href: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf" },
    { label: "NIST: Small business incident contacts and discussion exercises", href: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.50.pdf" },
    { label: "Visa: Reporting suspected payment data compromise", href: "https://www.visa.com/en-us/support/business/data-security" },
    { label: "Trolleys: Responsibilities and security incident reporting", href: "/company/legal/security-policy#incident" },
  ],
};
