import type { BlogArticle } from "./content";

export const purchaseRecordEvidenceArticle: BlogArticle = {
  path: "/company/blog/original-product-page-terms-dispute-evidence",
  title: "Today’s product page cannot explain yesterday’s sale",
  description: "A product dispute can turn on the offer, terms and variant the customer bought. Connect those original records to the supplied item before using today’s website as evidence.",
  summary: "The page has changed since the purchase. Find the description behind the order, then separate what the customer selected from what the business actually supplied.",
  searchTitle: "Original Product Pages, Checkout Terms and Product Dispute Evidence",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/return-terms-before-purchase", "/company/blog/chargeback-representment"],
  sections: [
    { id: "find-the-original-offer", title: "Find the offer behind this order" },
    { id: "identify-the-selected-item", title: "The product name may conceal the difference" },
    { id: "place-photos-in-the-history", title: "Give each photograph a place in the history" },
  ],
  sources: [
    { label: "Visa: Current rules for merchandise or services not as described", href: "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf" },
    { label: "Stripe: Purchase descriptions and evidence for product complaints", href: "https://docs.stripe.com/disputes/categories" },
    { label: "Stripe: Original listings, terms and product condition records", href: "https://docs.stripe.com/disputes/visual-evidence" },
    { label: "Stripe: Relevant excerpts and readable evidence", href: "https://docs.stripe.com/disputes/best-practices" },
    { label: "Visa: Original descriptions, disclosed condition and relevant dispute records", href: "https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf" },
    { label: "Trolleys: The original purchase and supporting evidence", href: "/services/disputes#evidence" },
  ],
};
