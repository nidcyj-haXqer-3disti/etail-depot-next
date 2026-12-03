import type { BlogArticle } from "./content";

export const digitalAccessEvidenceArticle: BlogArticle = {
  path: "/company/blog/digital-access-download-chargeback-evidence",
  title: "The customer clicked. The file stayed out of reach.",
  description: "Digital product chargeback evidence needs more than a download count. Explain what the event records, which purchase it belongs to and whether it answers the customer’s complaint.",
  summary: "A link can register an access attempt while the purchased content remains private. Read the event behind the number before using it to defend the sale.",
  searchTitle: "Digital Product Chargeback Evidence: Access Logs and Downloads",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/start-a-digital-product-business", "/company/blog/friendly-fraud"],
  sections: [
    { id: "what-the-counter-counts", title: "Find out what the counter counts" },
    { id: "connect-access-to-this-purchase", title: "Connect the event to this purchase" },
    { id: "answer-what-went-wrong", title: "A usable file can still be the wrong product" },
  ],
  sources: [
    { label: "Shopify: Access counts and externally hosted digital products", href: "https://help.shopify.com/en/manual/products/digital-service-product/digital-downloads" },
    { label: "Stripe: Digital activity records and different dispute reasons", href: "https://docs.stripe.com/disputes/categories" },
    { label: "Stripe: Relevant, readable evidence and its limits", href: "https://docs.stripe.com/disputes/best-practices" },
    { label: "Trolleys: Matching the case, purchase and supporting evidence", href: "/services/disputes#evidence" },
  ],
};
