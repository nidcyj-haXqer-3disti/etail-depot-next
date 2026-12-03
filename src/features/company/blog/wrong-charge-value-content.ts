import type { BlogArticle } from "./content";

export const wrongChargeValueArticle: BlogArticle = {
  path: "/company/blog/successful-payment-wrong-amount-currency",
  title: "The payment succeeded for a purchase the customer did not agree to.",
  description: "A successful payment can still contain the wrong amount or currency. Establish the recorded charge, contain the affected checkout path and resolve the customer’s purchase without duplicating collection.",
  summary: "A decimal or currency mistake needs more than a corrected receipt. The original payment, customer agreement and supported remedy must remain connected.",
  searchTitle: "Successful Card Payment With the Wrong Amount or Currency",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/invalid-payment-amount-checkout", "/company/blog/how-multicurrency-ecommerce-payments-work"],
  sections: [
    { id: "establish-the-difference", title: "First establish which amount is wrong" },
    { id: "repair-the-payment", title: "Correct the payment as well as the screen" },
    { id: "find-the-affected-orders", title: "Find the other purchases that took the same path" },
  ],
  sources: [
    { label: "Stripe: Charge currency, settlement currency and minor units", href: "https://docs.stripe.com/currencies" },
    { label: "Cybersource: Total amount format and processor conditions", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-amount-details-total-amount.html" },
    { label: "Stripe: Refund limits, destinations and payment cancellation", href: "https://docs.stripe.com/refunds" },
    { label: "Cybersource: Void eligibility and remaining holds", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-void.html" },
  ],
};
