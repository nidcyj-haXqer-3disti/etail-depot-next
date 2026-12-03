import type { BlogArticle } from "./content";

export const paymentIncidentIdentityArticle: BlogArticle = {
  path: "/company/blog/payment-incident-version-timeline-network-evidence",
  title: "When a payment fails, know which checkout was actually running",
  description: "The latest code is not evidence of what handled an earlier purchase. Connect the failed attempt to its deployed version, timing and actual point of interruption.",
  summary: "A useful payment investigation preserves the system that handled the purchase. Specific release and connection evidence can spare merchants a costly repair based on the wrong explanation.",
  searchTitle: "Payment Incident Evidence: Versions, Timing and Network Failures",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-reference-order-attempt-account", "/company/blog/payment-issue-multiple-vendors"],
  sections: [
    { id: "find-the-running-version", title: "The repository is not the running checkout" },
    { id: "locate-the-interruption", title: "Locate the interruption before assigning the repair" },
    { id: "reproduce-the-condition", title: "Reproduce the condition without borrowing the customer’s card" },
  ],
  sources: [
    { label: "Visa: Preserving incident evidence with hosting and service providers", href: "https://www.visa.com/vcom-assets/content/dam/VCOM/download/merchants/cisp-what-to-do-if-compromised.pdf" },
    { label: "OpenTelemetry: Identifying a running service version", href: "https://opentelemetry.io/docs/specs/semconv/resource/service/" },
    { label: "OpenTelemetry: Event time and observation time", href: "https://opentelemetry.io/docs/specs/otel/logs/data-model/" },
    { label: "OWASP: Useful logging context and sensitive data exclusions", href: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
    { label: "Visa Acceptance Solutions: Diagnosing the connection stage", href: "https://support.visaacceptance.com/knowledgebase/Knowledgearticle/?code=000003110" },
    { label: "Cybersource: Separate sandbox credentials and test data", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
  ],
};
