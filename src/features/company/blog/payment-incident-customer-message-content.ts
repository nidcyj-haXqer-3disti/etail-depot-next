import type { BlogArticle } from "./content";

export const paymentIncidentCustomerMessageArticle: BlogArticle = {
  path: "/company/blog/payment-security-incident-customer-communication",
  title: "Customers need an answer before the investigation is finished",
  description: "Explain a suspected checkout security incident without guessing about a breach or a payment result. Keep customer updates accurate while required notifications receive separate review.",
  summary: "A shopper needs to understand their order and what to do next. Give them verified information without making promises the security investigation cannot yet support.",
  searchTitle: "Customer Communication During a Payment Security Investigation",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-security-incident-response-authority", "/company/blog/account-takeover-fraud"],
  sections: [
    { id: "say-what-is-known", title: "Give the customer a fact they can use" },
    { id: "different-notices", title: "A service update does not settle notification duties" },
    { id: "keep-the-answer-current", title: "The next employee should give the same current answer" },
  ],
  sources: [
    { label: "FTC: Accurate breach communication, notification and customer protection", href: "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business" },
    { label: "NIST: Coordination, formal notification and public communication", href: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf" },
    { label: "Trolleys: Shared security responsibilities and incident reporting", href: "/company/legal/security-policy" },
  ],
};
