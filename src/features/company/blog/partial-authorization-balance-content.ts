import type { BlogArticle } from "./content";

export const partialAuthorizationBalanceArticle: BlogArticle = {
  path: "/company/blog/partial-card-authorization-order-balance",
  title: "Part of the payment is approved. The order still needs a decision.",
  description: "A partial card authorization leaves a balance to resolve. Decide how the whole order will be completed or unwound before treating the smaller approval as a successful sale.",
  summary: "The useful question is whether the store can finish the purchase, including the part the first card did not cover.",
  searchTitle: "Partial Card Authorization: Completing the Remaining Order Balance",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-authorization", "/company/blog/deposit-versus-card-authorization"],
  sections: [
    { id: "what-was-approved", title: "Read the amount behind the approval" },
    { id: "remaining-balance", title: "The remaining balance is part of the same purchase" },
    { id: "unfinished-purchase", title: "Decide how an unfinished purchase ends" },
  ],
  sources: [
    { label: "Cybersource: Partial authorization in a documented sale flow", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-sales/payments-intro-processing-sales-dual/payments-intro-processing-sales-dual-partialauth.html" },
    { label: "Stripe: Partial authorization, capture and remaining balances", href: "https://docs.stripe.com/payments/partial-authorization" },
    { label: "Stripe: Authorization holds, cancellation and partial capture", href: "https://docs.stripe.com/payments/place-a-hold-on-a-payment-method" },
  ],
};
