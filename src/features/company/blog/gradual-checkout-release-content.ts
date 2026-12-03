import type { BlogArticle } from "./content";

export const gradualCheckoutReleaseArticle: BlogArticle = {
  path: "/company/blog/gradual-checkout-release-payment-attempts",
  title: "A small checkout rollout can still leave a whole order unfinished",
  description: "A gradual release limits exposure only when each purchase stays coherent. Keep the customer, payment attempt and background work on a supported path.",
  summary: "Feature flags can choose who sees a checkout change. The merchant still needs stable purchase handling, useful evidence and a way to stop new exposure without abandoning existing payments.",
  searchTitle: "Gradual Checkout Releases, Feature Flags and Payment Recovery",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-release-open-browser-compatibility", "/company/blog/checkout-launch-support-first-orders"],
  sections: [
    { id: "choose-the-purchase", title: "Choose a purchase path, not a new answer on every request" },
    { id: "keep-the-workers", title: "Background work belongs to the same purchase" },
    { id: "read-the-small-release", title: "A small release needs a meaningful comparison" },
    { id: "stop-without-abandoning", title: "Stop the rollout without abandoning its orders" },
  ],
  sources: [
    { label: "OpenFeature: Evaluation context and targeting keys", href: "https://openfeature.dev/specification/sections/evaluation-context/" },
    { label: "OpenFeature: Flag evaluation and default behavior", href: "https://openfeature.dev/specification/sections/flag-evaluation/" },
    { label: "Google SRE: Canary release scope and evaluation", href: "https://sre.google/workbook/canarying-releases/" },
    { label: "AWS: Backward compatibility and rollback during deployment", href: "https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments" },
    { label: "Cybersource: Recovering payment timeouts", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
