import type { BlogArticle } from "./content";

export const submittedOrderVersionArticle: BlogArticle = {
  path: "/company/blog/order-changes-during-payment-submission",
  title: "Which version of the order did the customer pay for?",
  description: "An order can change while payment is running. Keep the customer’s confirmed purchase, final shipping and tax calculation, and original payment attempt tied to the same version.",
  summary: "Late shipping quotes, tax updates and edits from another tab can leave a valid payment attached to the wrong purchase. Decide what becomes fixed when the customer submits.",
  searchTitle: "Order Changes, Late Shipping and Tax During Payment Submission",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/order-edits-after-payment-capture", "/company/blog/invalid-payment-amount-checkout"],
  sections: [
    { id: "the-submitted-purchase", title: "Keep the purchase that was actually submitted" },
    { id: "finish-the-quote", title: "A late calculation needs a decision before payment" },
    { id: "edits-during-payment", title: "An edit cannot silently replace an operation in progress" },
    { id: "test-the-order-of-events", title: "Test the order of events, not only the final amount" },
  ],
  sources: [
    { label: "OWASP: Protecting transaction data through authorization", href: "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html" },
    { label: "OWASP: Trusted totals and matching the payment result", href: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html" },
    { label: "W3C: Reviewing and correcting important submissions", href: "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html" },
  ],
};
