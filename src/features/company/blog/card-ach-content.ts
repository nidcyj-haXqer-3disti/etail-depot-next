import type { BlogArticle } from "./content";

/** Archive G0005, adapted with current payment authorization and account guidance. */
export const cardAchArticle: BlogArticle = {
  path: "/company/blog/card-vs-ach-payments",
  title: "ACH vs. card payments: choosing how customers pay",
  description: "A customer wants an order shipped today. Another pays the same invoice every month. How much time can you give a payment to clear, and what would a failed collection cost?",
  summary: "Compare ACH debits and card payments for invoices and online orders. See what approval means, when to ship and which costs to include.",
  searchTitle: "ACH vs. card payments: fees, timing and returns",
  relatedPaths: ["/company/blog/ach-debit", "/company/blog/card-authorization"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "payment-signal", title: "Understand what an approval tells you" },
    { id: "sale-fit", title: "Match the method to the sale" },
    { id: "compare-proposals", title: "Compare the complete arrangement" },
    { id: "before-launch", title: "Check the whole payment journey" },
  ],
  sources: [
    { label: "Cybersource: Card authorization", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/fdiglobal/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-auth.html" },
    { label: "Nacha: How ACH works", href: "https://achdevguide.nacha.org/how-ach-works" },
    { label: "Stripe: ACH Direct Debit processing and exceptions", href: "https://docs.stripe.com/payments/ach-direct-debit" },
    { label: "Etail Depot: Payment method and recurring billing terms", href: "/company/legal/merchant-services" },
    { label: "Etail Depot: ACH availability and account terms", href: "/services/ach-payments" },
  ],
};
