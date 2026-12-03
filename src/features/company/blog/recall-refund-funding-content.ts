import type { BlogArticle } from "./content";

export const recallRefundFundingArticle: BlogArticle = {
  path: "/company/blog/product-recall-refund-funding",
  title: "The recall notice is ready. Is the refund money?",
  description: "A product recall can bring months of sales back as refund requests at once. Connect the agreed remedy, affected purchases and available funding before promising a payment outcome.",
  summary: "The sales money has already paid suppliers and wages. A recall brings those purchases back together. The business needs a funded remedy as well as a clear announcement.",
  searchTitle: "Planning Refund Funding for a Product Recall",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/negative-merchant-balance-new-sales", "/company/blog/card-payment-refunds"],
  sections: [
    { id: "fund-the-remedy", title: "Fund the remedy you have actually agreed" },
    { id: "find-the-available-money", title: "Yesterday’s sales are not today’s refund balance" },
    { id: "follow-each-return", title: "The announcement starts the work" },
  ],
  sources: [
    { label: "CPSC: Recall planning and corrective action plans", href: "https://www.cpsc.gov/Business--Manufacturing/Recall-Guidance/How-to-Conduct-a-Recall" },
    { label: "CPSC: Affected products, remedies and recall follow-up", href: "https://www.cpsc.gov/Business--Manufacturing/Recall-Guidance/Recall-Checklist" },
    { label: "Stripe: Available balances and pending card refunds", href: "https://docs.stripe.com/refunds" },
    { label: "Trolleys: Refund actions and confirmed outcomes", href: "/services/refunds" },
  ],
};
