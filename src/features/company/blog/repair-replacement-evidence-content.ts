import type { BlogArticle } from "./content";

export const repairReplacementEvidenceArticle: BlogArticle = {
  path: "/company/blog/repair-replacement-chargeback-evidence",
  title: "The replacement arrived. The dispute is still open.",
  description: "A repair or replacement changes the customer’s experience, but the dispute needs its own response. Connect the returned item, work performed and agreed remedy to the original charge.",
  summary: "The warehouse has finished the exchange. Support has closed the ticket. Neither record tells the payment team whether the customer’s complaint or card dispute is resolved.",
  searchTitle: "Repair and Replacement Records in a Chargeback Response",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/original-product-page-terms-dispute-evidence", "/company/blog/chargeback-representment"],
  sections: [
    { id: "what-came-back", title: "Start with the item that came back" },
    { id: "what-the-repair-established", title: "A completed repair needs a result" },
    { id: "follow-the-replacement", title: "Follow the replacement without losing the first sale" },
  ],
  sources: [
    { label: "Stripe: Product complaints, communication and refund evidence", href: "https://docs.stripe.com/disputes/categories" },
    { label: "Shopify: Return processing, exchanges and separate financial actions", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns" },
    { label: "Visa: Delivery acknowledgment and case guidance", href: "https://www.visa.com/en-us/support/business/dispute-resolution" },
    { label: "Stripe: A customer withdrawal still needs a dispute response", href: "https://docs.stripe.com/disputes/withdrawing" },
    { label: "FTC: Warranty coverage, remedies and the claims process", href: "https://consumer.ftc.gov/articles/warranties" },
    { label: "Trolleys: Original payment, evidence and the case outcome", href: "/services/disputes" },
  ],
};
