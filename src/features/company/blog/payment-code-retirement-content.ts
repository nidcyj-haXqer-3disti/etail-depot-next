import type { BlogArticle } from "./content";

export const paymentCodeRetirementArticle: BlogArticle = {
  path: "/company/blog/retire-old-checkout-code-pending-payments",
  title: "The old checkout may still have work to finish",
  description: "Removing a payment component takes more than switching new orders. Account for pending work, notification destinations and the support route for earlier purchases.",
  summary: "Retire old checkout components when their remaining responsibilities have ended or moved to a verified replacement. Keep software removal separate from merchant account closure.",
  searchTitle: "Retiring Old Payment Code and Migrating Checkout Callbacks",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/use-multiple-payment-gateways", "/company/blog/checkout-release-open-browser-compatibility"],
  sections: [
    { id: "stop-new-work-first", title: "An unused checkout can still own a payment" },
    { id: "move-the-receiver", title: "Move the delivery before removing the receiver" },
    { id: "prove-the-exit", title: "Retire the component when its responsibilities have moved" },
  ],
  sources: [
    { label: "AWS: Dependency review and controlled application retirement", href: "https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-app-retirement-best-practices/best-practices.html" },
    { label: "Cybersource: Updating a webhook subscription", href: "https://developer.cybersource.com/docs/cybs/en-us/webhooks/implementation/all/rest/webhooks/wh-fg-subscription-manage-intro/wh-fg-subscription-manage-patch-intro.html" },
    { label: "Cybersource: Webhook URL review and approval", href: "https://developer.cybersource.com/docs/cybs/en-us/webhooks/implementation/all/rest/webhooks/wh-fg-subscribe-intro/wh-fg-url-validation.html" },
    { label: "Cybersource: Notification receiver security", href: "https://developer.cybersource.com/docs/cybs/en-us/webhooks/implementation/all/rest/webhooks/wh-fg-server-security.html" },
    { label: "Cybersource: Notification retry policy", href: "https://developer.cybersource.com/docs/cybs/en-us/webhooks/implementation/all/rest/webhooks/wh-fg-optional-intro/wh-fg-optional-retry.html" },
    { label: "Cybersource: Refunds linked to the original capture or sale", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-processing-basic-intro/payments-processing-basic-refund-intro.html" },
  ],
};
