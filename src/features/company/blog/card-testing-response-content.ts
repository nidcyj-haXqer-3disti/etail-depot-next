import type { BlogArticle } from "./content";

export const cardTestingResponseArticle: BlogArticle = {
  path: "/company/blog/card-testing-payment-attempts-without-orders",
  title: "The payment attempts went up. The orders did not.",
  description: "A burst of failed payments can be an attack, a checkout fault or both. Recognize possible card testing, protect customers and coordinate the response with your payment team.",
  summary: "The store is quiet, but the gateway is busy. Before treating the increase as more customers, find out what is generating the attempts and who can stop it.",
  searchTitle: "Card Testing Attacks: Merchant Response and Checkout Controls",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/authorization-fees-failed-payments", "/company/blog/fraud-detection-data-analytics"],
  sections: [
    { id: "read-the-divergence", title: "Start with the gap between attempts and purchases" },
    { id: "protect-the-connection", title: "The website and payment team need the same incident" },
    { id: "after-the-spike", title: "Quieter traffic still leaves work to finish" },
  ],
  sources: [
    { label: "OWASP: Sensitive information and access to diagnostic logs", href: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
    { label: "OWASP: Public errors and protected diagnostic details", href: "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html" },
    { label: "Stripe: Customer messages for sensitive decline reasons", href: "https://docs.stripe.com/declines/codes" },
    { label: "Visa: Enumeration mitigation and considerations for merchants", href: "https://usa.visa.com/dam/VCOM/global/support-legal/documents/anti-enumeration-and-account-testing-best-practices-merchant.pdf" },
    { label: "Stripe: Card testing, affected endpoints and prevention", href: "https://docs.stripe.com/disputes/prevention/card-testing" },
    { label: "Cybersource: Card testing controls and merchant responsibilities", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/payments-testing-services.html" },
    { label: "Etail Depot: Processing fees and separately agreed event fees", href: "/company/legal/fees#calculation" },
  ],
};
