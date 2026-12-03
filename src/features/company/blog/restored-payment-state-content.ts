import type { BlogArticle } from "./content";

export const restoredPaymentStateArticle: BlogArticle = {
  path: "/company/blog/database-restore-merchant-routing-payment-recovery",
  title: "Restoring the store does not rewind its payments",
  description: "An older database can bring back earlier account settings and unfinished jobs. Before reopening checkout, reconcile the restored store with the payments that already happened.",
  summary: "A technically successful restore can leave a business pointing at the wrong account or repeating completed work. Recovery must account for current routing and the activity missing from the backup.",
  searchTitle: "Database Restore: Merchant Routing and Payment Recovery",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-reference-order-attempt-account", "/company/blog/gateway-approval-order-database-rollback"],
  sections: [
    { id: "restore-point-business-gap", title: "The restore point leaves a business gap" },
    { id: "current-routing-not-old-settings", title: "Check where the recovered store will send money requests" },
    { id: "resume-work-without-repeating-it", title: "Resume the work without repeating the payment" },
    { id: "recovery-proves-more-than-startup", title: "A recovery rehearsal needs activity after the backup" },
  ],
  sources: [
    { label: "Amazon RDS: Restoring a database to a selected point in time", href: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html" },
    { label: "OWASP: Secret consumers, replacement and recovery", href: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    { label: "AWS: Database changes, outgoing messages and duplicate delivery", href: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" },
    { label: "Cybersource: Establishing the original payment outcome", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "OWASP: Verified payment results and repeated fulfillment", href: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html" },
  ],
};
