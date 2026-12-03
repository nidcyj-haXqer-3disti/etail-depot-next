import type { BlogArticle } from "./content";

export const depositOrAuthorizationArticle: BlogArticle = {
  path: "/company/blog/deposit-versus-card-authorization",
  title: "A deposit and a card hold make different promises",
  description: "A collected deposit and a full card authorization create different obligations. Choose the payment arrangement around the work, the customer and the later balance.",
  summary: "Taking part of the price now is not the same as reserving the whole amount for later. The distinction matters before the customer commits.",
  searchTitle: "Deposit vs Card Authorization: Choosing a Payment Arrangement",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/deposits-milestone-billing-merchant-review", "/company/blog/card-authorization"],
  sections: [
    { id: "different-commitments", title: "Start with what the customer is agreeing to" },
    { id: "match-the-work", title: "The work schedule should survive the payment choice" },
    { id: "finish-the-balance", title: "Make the later balance a real part of the offer" },
  ],
  sources: [
    { label: "Michigan Attorney General: Cancellation rights and the basis of permitted costs", href: "https://www.michigan.gov/consumerprotection/protect-yourself/consumer-alerts/shopping/contract-cancellation-information-for-consumers" },
    { label: "Stripe: Authorization validity and partial capture limits", href: "https://docs.stripe.com/payments/place-a-hold-on-a-payment-method" },
    { label: "Shopify: Deposits and the remaining balance", href: "https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms" },
    { label: "Shopify: Partial payment records and requirements", href: "https://help.shopify.com/en/manual/payments/partial-payments" },
    { label: "Trolleys: Activities requiring written approval", href: "/company/legal/acceptable-use#review" },
  ],
};
