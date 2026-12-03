import type { BlogArticle } from "./content";

export const paymentConfigRotationArticle: BlogArticle = {
  path: "/company/blog/payment-credential-change-deployment-rollback",
  title: "Replacing the payment key is only half the change",
  description: "A new gateway credential must reach every system that uses it. Plan the change around running software, account settings and a recovery route that still works.",
  summary: "The key can be correct while one worker still uses the old value. Treat credential replacement and gateway configuration as operating changes, not just edits to a deployment file.",
  searchTitle: "Cybersource Credential Rotation and Checkout Configuration Rollback",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-migration-rollback-decision", "/company/blog/checkout-release-open-browser-compatibility"],
  sections: [
    { id: "who-still-uses-the-key", title: "Find every system that still uses the old credential" },
    { id: "prove-the-change", title: "A saved value is not a completed transition" },
    { id: "restore-the-combination", title: "Restoring code does not restore the account configuration" },
    { id: "leave-a-maintainable-record", title: "Leave a record the next maintainer can use" },
  ],
  sources: [
    { label: "Stripe: Compromised key activity and preventing repeated exposure", href: "https://support.stripe.com/questions/protecting-against-compromised-api-keys" },
    { label: "GitHub: Exposed credentials, repository history and prevention", href: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
    { label: "Cybersource: REST API key types and environment separation", href: "https://developer.cybersource.com/docs/cybs/en-us/security-keys/user/all/ada/security-keys/keys-manage/keys-rest-intro.html" },
    { label: "OWASP: Secret rotation, consumers and incident recovery", href: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    { label: "AWS: Testing compatibility and rollback", href: "https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html" },
  ],
};
