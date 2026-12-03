import type { BlogArticle } from "./content";

export const paymentFailureRehearsalArticle: BlogArticle = {
  path: "/company/blog/payment-failure-tests-live-boundary",
  title: "A failed payment test should tell you what actually failed",
  description: "A timeout screen does not prove that checkout can recover an interrupted payment. Test the right failure, keep it isolated and inspect what the store does next.",
  summary: "The useful evidence is where the test interrupted the purchase, what still reached the provider and whether the original order can recover without another collection.",
  searchTitle: "Payment Failure Testing: Sandbox, Invalid Tokens and Slow Requests",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-gateway-testing", "/company/blog/payment-token-expiry-queued-work"],
  sections: [
    { id: "name-the-interruption", title: "Name the interruption before judging the result" },
    { id: "keep-the-test-contained", title: "Make the test invalid without making the live account unusable" },
    { id: "account-for-the-wait", title: "Find out whose clock consumed the wait" },
    { id: "ask-for-the-recovery", title: "Ask for the recovery, not another screenshot" },
  ],
  sources: [
    { label: "Cybersource: Separate sandbox credentials and simulated payments", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
    { label: "Cybersource: Sandbox testing limits", href: "https://developer.cybersource.com/support/faqs.html" },
    { label: "Visa Acceptance: Transient token verification", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/transient-tokens/token-verification/" },
    { label: "OWASP: Validating allowed values and business meaning", href: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" },
    { label: "AWS: Function initialization and request latency", href: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html" },
    { label: "Cybersource: Recovering an uncertain original payment", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
