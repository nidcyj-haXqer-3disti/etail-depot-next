import type { BlogArticle } from "./content";

export const openCheckoutReleaseArticle: BlogArticle = {
  path: "/company/blog/checkout-release-open-browser-compatibility",
  title: "A checkout release has to work for the shopper already there",
  description: "An open checkout can outlive the website version that created it. Plan compatibility, safe renewal and payment recovery before changing the server behind a purchase in progress.",
  summary: "A fresh checkout test misses the customer who opened a tab before deployment. Accept the transition between versions, including purchases that cannot safely continue unchanged.",
  searchTitle: "Checkout Deployment Compatibility for Open Browser Sessions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-service-worker-payment-session-cache", "/company/blog/payment-migration-rollback-decision"],
  sections: [
    { id: "the-release-does-not-replace-every-tab", title: "Deployment does not replace the customer’s open tab" },
    { id: "choose-a-safe-transition", title: "Choose how the unfinished purchase continues" },
    { id: "refresh-is-not-a-payment-decision", title: "A refresh cannot decide whether payment happened" },
    { id: "test-across-the-release", title: "Test a purchase that crosses the release" },
  ],
  sources: [
    { label: "MDN: Page restoration and the browser history cache", href: "https://developer.mozilla.org/en-US/docs/Glossary/bfcache" },
    { label: "AWS: Compatibility and rollback during deployments", href: "https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments" },
    { label: "AWS: Testing coexistence of old and new versions", href: "https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html" },
    { label: "Cybersource: Investigating a payment after an interrupted response", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
