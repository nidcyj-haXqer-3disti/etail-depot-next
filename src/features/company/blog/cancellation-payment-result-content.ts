import type { BlogArticle } from "./content";

export const cancellationPaymentResultArticle: BlogArticle = {
  path: "/company/blog/order-cancellation-capture-confirmation",
  title: "Who stops the charge when a customer cancels?",
  description: "A cancellation request can arrive while payment or fulfillment is still moving. Confirm what stopped, what was captured and which correction actually completed.",
  summary: "Keep cancellation requests visible to the teams and systems that capture payments. A saved order status or a sent void request does not establish the final result.",
  searchTitle: "Order Cancellation and Payment Capture: Confirming the Result",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/canceled-order-processing-fees", "/company/blog/payment-capture"],
  sections: [
    { id: "stop-the-next-action", title: "The request must reach whoever acts next" },
    { id: "establish-the-payment-result", title: "Find out what happened to the payment" },
    { id: "confirm-the-correction", title: "A correction also needs a confirmed result" },
  ],
  sources: [
    { label: "Cybersource: Void eligibility and remaining authorizations", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-void.html" },
    { label: "Cybersource: Uncertain results and recovery confirmation", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Shopify: Cancellation and follow-up actions", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders" },
  ],
};
