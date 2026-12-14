import type { BlogArticle } from "./content";

export const checkoutLaunchCoverageArticle: BlogArticle = {
  path: "/company/blog/checkout-launch-support-first-orders",
  title: "Launch checkout when someone can stay with the first orders",
  description: "A quiet launch window is useful only if the right people can investigate, pause and resolve a payment problem. Plan the first orders and the handoff that follows.",
  summary: "Choose a checkout launch around the people who can act. Keep controlled live validation, customer exposure and unfinished payment work separate in the release decision.",
  searchTitle: "Checkout Launch Timing, Support Coverage and First Live Orders",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/gradual-checkout-release-payment-attempts", "/company/blog/daily-payment-exception-review"],
  sections: [
    { id: "quiet-is-not-covered", title: "A quiet hour can be an expensive hour to be alone" },
    { id: "first-orders-have-owners", title: "Watch the first orders through the work they create" },
    { id: "handoff-before-signoff", title: "End the launch window with a handoff" },
  ],
  sources: [
    { label: "Google SRE: Coordinating launches and operational readiness", href: "https://sre.google/sre-book/reliable-product-launches/" },
    { label: "Cybersource: Sandbox boundaries and separate production credentials", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
    { label: "Cybersource: Resolving an unknown payment outcome", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
