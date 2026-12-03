import type { BlogArticle } from "./content";

export const declineCustomerDignityArticle: BlogArticle = {
  path: "/company/blog/customer-support-after-card-decline",
  title: "A declined payment should not become a personal question",
  description: "Help a customer recover from a declined card without guessing their finances, exposing private details or encouraging another uncertain payment.",
  summary: "The response concerns a purchase. Support should not turn it into a judgment about the person trying to pay.",
  searchTitle: "Customer Support After a Card Decline: Clear, Private, Useful",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/credit-card-declines", "/company/blog/payment-confirmation-pages"],
  sections: [
    { id: "say-what-you-know", title: "Explain the payment result, not the customer" },
    { id: "leave-the-choice-private", title: "Give the buyer a private choice" },
    { id: "prepare-the-conversation", title: "Prepare the conversation as carefully as the checkout" },
  ],
  sources: [
    { label: "Stripe: Decline meanings, sensitive responses and permitted next steps", href: "https://docs.stripe.com/declines/codes" },
    { label: "Cybersource: Unknown results and transaction recovery", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "FTC: Limiting collection and access to personal information", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
  ],
};
