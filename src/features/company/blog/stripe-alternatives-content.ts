import type { BlogArticle } from "./content";

/** Archive G0327, reviewed against current provider documentation and the Etail offer. */
export const stripeAlternativesArticle: BlogArticle = {
  path: "/company/blog/stripe-alternatives",
  title: "Switching from Stripe? Compare what changes for your store",
  description: "Stripe and Trolleys publish the same base rate for US domestic online card payments. What would a switch change for your checkout, your bill and the person who handles a refund?",
  summary: "Compare Stripe and Trolleys for US online sales. See how payment link fees, subscriptions, checkout setup and support affect the cost of switching.",
  searchTitle: "Trolleys as a Stripe alternative for US online stores",
  relatedPaths: ["/company/blog/choose-a-merchant-services-provider", "/company/blog/switch-payment-processors"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "payment-workflow", title: "Start with how you sell" },
    { id: "checkout-options", title: "Compare checkout options" },
    { id: "compare-pricing", title: "Compare total costs" },
    { id: "payouts-and-approval", title: "Check approval and merchant funding" },
    { id: "support-and-records", title: "Ask about support and records" },
    { id: "before-switching", title: "Before you switch" },
  ],
  sources: [
    { label: "Stripe: US pricing", href: "https://stripe.com/us/pricing" },
    { label: "Stripe: Payment Links", href: "https://docs.stripe.com/payment-links" },
    { label: "Stripe: Online payment options", href: "https://docs.stripe.com/payments/online-payments" },
    { label: "Stripe: Payout timing", href: "https://docs.stripe.com/payouts" },
    { label: "Cybersource: Recurring Billing", href: "https://developer.cybersource.com/docs/cybs/en-us/recurring-billing/user/all/rest/recurring-billing-user.html" },
    { label: "Etail Depot: Pricing and additional fees", href: "/pricing" },
    { label: "Etail Depot: Switching merchant services", href: "/use-cases/switch-merchant-services" },
  ],
};
