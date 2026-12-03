import type { BlogArticle } from "./content";

export const nonchargingCheckoutMonitoringArticle: BlogArticle = {
  path: "/company/blog/checkout-health-checks-without-charges",
  title: "Your checkout can be online while customers cannot pay",
  description: "A reachable checkout is not proof of a working payment journey. Separate nonfinancial availability checks, isolated sandbox tests and the outcomes of actual customer payments.",
  summary: "Build a useful view of checkout health without turning an uptime monitor into a payment bot. Measure each stage honestly and give real exceptions a responsible owner.",
  searchTitle: "Checkout Health Checks Without Charging Customers",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/decline-spike-after-checkout-change", "/company/blog/payment-token-expiry-queued-work"],
  sections: [
    { id: "name-the-green-result", title: "Give the green result a precise name" },
    { id: "keep-the-probe-nonfinancial", title: "An availability check should not become a customer payment" },
    { id: "observe-real-outcomes", title: "Let actual payments supply the financial evidence" },
    { id: "make-the-warning-useful", title: "A warning needs a person who can act" },
  ],
  sources: [
    { label: "Google SRE: Visible behavior, internal signals and meaningful alerts", href: "https://sre.google/sre-book/monitoring-distributed-systems/" },
    { label: "Cybersource: Sandbox isolation and test credentials", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
    { label: "Cybersource: Sandbox testing limits", href: "https://developer.cybersource.com/support/faqs.html" },
    { label: "Visa Acceptance: Transient token and automatic processing flows", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/transient-tokens/transient-tokens/" },
    { label: "Cybersource: Unknown results and limits on repeated transaction searches", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
