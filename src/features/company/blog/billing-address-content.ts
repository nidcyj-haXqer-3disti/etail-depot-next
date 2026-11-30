import type { BlogArticle } from "./content";

/** Archive G0587, adapted around legitimate address mismatches and payment recovery. */
export const billingAddressArticle: BlogArticle = {
  path: "/company/blog/billing-address",
  title: "A billing address mismatch is not a fraud verdict",
  description: "A correct delivery address can still be the wrong address for a card payment. Understanding the mismatch helps your team recover a legitimate sale without dismissing a useful risk signal.",
  summary: "A business card can use a head office address while the order goes to a branch. Read the address check and the payment result before deciding what happened.",
  searchTitle: "Billing address mismatches: what AVS checks really tell you",
  relatedPaths: ["/company/blog/card-authorization", "/company/blog/credit-card-declines"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "Stripe: Card and billing address verification", href: "https://docs.stripe.com/disputes/prevention/verification" },
    { label: "Cybersource: Secure Acceptance address verification results", href: "https://developer.cybersource.com/docs/cybs/en-us/sa/developer/all/sa-checkout/secure-acceptance/sa-avs-codes.html" },
    { label: "Cybersource: Secure Acceptance payment results", href: "https://developer.cybersource.com/docs/cybs/en-us/sa/developer/all/sa-checkout/secure-acceptance/sa-reason-codes.html" },
    { label: "Cybersource: Secure Acceptance authorization reversal settings", href: "https://developer.cybersource.com/docs/cybs/en-us/sa/developer/all/sa-checkout/secure-acceptance/sa-payment-configuration.html" },
  ],
};
