import type { BlogArticle } from "./content";

export const paymentSupportVerificationArticle: BlogArticle = {
  path: "/company/blog/verify-payment-support-calls-remote-access",
  title: "The caller knows your store. That does not make them your processor.",
  description: "Verify payment support before granting access, scanning a setup code or paying a security renewal. A familiar account detail should not become permission to change the account.",
  summary: "A convincing support request can arrive when the team is busy or checkout needs attention. Give staff a way to verify the request without handing over the account.",
  searchTitle: "Verify Payment Support Calls, QR Codes and Remote Access",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-provider-contractor-access", "/company/blog/account-takeover-fraud"],
  sections: [
    { id: "confirm-the-request", title: "Verify the request outside the request" },
    { id: "agree-the-session", title: "A genuine technician still needs a defined job" },
    { id: "keep-the-decision", title: "Leave the next manager a decision they can follow" },
  ],
  sources: [
    { label: "FTC: Impersonation, fake invoices and staff awareness", href: "https://www.ftc.gov/business-guidance/resources/scams-your-small-business-guide-business" },
    { label: "FTC: Support impersonators and false subscription renewals", href: "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams" },
    { label: "FTC: Unexpected QR codes and misleading destinations", href: "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information" },
    { label: "PCI SSC: Limiting and securing remote access", href: "https://blog.pcisecuritystandards.org/back-to-basics-secure-remote-access" },
    { label: "NIST: New authentication methods and device binding", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
    { label: "Trolleys: Account access and incident reporting", href: "/company/legal/security-policy" },
  ],
};
