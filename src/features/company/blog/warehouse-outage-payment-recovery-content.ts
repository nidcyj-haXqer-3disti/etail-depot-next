import type { BlogArticle } from "./content";

export const warehouseOutagePaymentRecoveryArticle: BlogArticle = {
  path: "/company/blog/warehouse-outage-payment-capture-recovery",
  title: "The warehouse is back. The payment work is not finished.",
  description: "Restoring warehouse software does not establish which parcels left or which captures completed. Recover the interrupted order history before releasing the backlog.",
  summary: "After a warehouse outage, compare actual fulfillment with payment operations. Resume only the work that remains, without repeating a charge or a shipment.",
  searchTitle: "Payment Capture Recovery After a Warehouse System Outage",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/capture-failure-after-shipment", "/company/blog/split-warehouse-payment-responsibility"],
  sections: [
    { id: "restored-screen", title: "A working screen is only part of recovery" },
    { id: "what-actually-moved", title: "Reconstruct what moved while the connection was missing" },
    { id: "release-the-right-work", title: "Let the backlog move without repeating the sale" },
  ],
  sources: [
    { label: "Shopify: Capture at fulfillment and conflicting capture arrangements", href: "https://help.shopify.com/en/manual/payments/payment-authorization" },
    { label: "Cybersource: Capture timeouts and verification before another action", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Cybersource: Notification delivery depends on the subscription retry policy", href: "https://developer.cybersource.com/docs/cybs/en-us/webhooks/implementation/all/rest/webhooks/wh-fg-optional-intro/wh-fg-optional-retry.html" },
  ],
};
