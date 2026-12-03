import type { BlogArticle } from "./content";

export const checkoutCacheBoundaryArticle: BlogArticle = {
  path: "/company/blog/checkout-service-worker-payment-session-cache",
  title: "The checkout you fixed can still be running on a customer’s phone",
  description: "A fresh browser can miss an older service worker or a saved checkout response. Separate reusable page files from the private payment session for each purchase.",
  summary: "A fast cached page and a current payment session are different things. Test returning visitors, identify who owns each cache and prevent one purchase’s response from serving another.",
  searchTitle: "Checkout Service Workers, Stale Scripts and Payment Session Caching",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-release-open-browser-compatibility", "/company/blog/payment-token-expiry-queued-work"],
  sections: [
    { id: "which-copy-is-running", title: "Find which copy the customer receives" },
    { id: "do-not-share-the-purchase", title: "A reusable page must not reuse someone else’s purchase" },
    { id: "own-the-cache-rule", title: "One cache header does not govern every stored copy" },
    { id: "returning-customer-test", title: "Test the visitor who has been here before" },
  ],
  sources: [
    { label: "MDN: Service worker updates and waiting behavior", href: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers" },
    { label: "MDN: Explicit Cache API storage and updates", href: "https://developer.mozilla.org/en-US/docs/Web/API/Cache" },
    { label: "MDN: Cache controls for private and stored responses", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control" },
    { label: "Cybersource: Fresh sessions and expired capture contexts", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/troubleshooting/" },
  ],
};
