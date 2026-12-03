import type { BlogArticle } from "./content";

export const bundleStockEconomicsArticle: BlogArticle = {
  path: "/company/blog/bundle-savings-stock-availability",
  title: "The bundle still sells. The scarce item changes the decision.",
  description: "A bundle built to move spare stock can start consuming the item customers most want. Its advertised saving may stay the same while the value of the inventory inside it changes.",
  summary: "Review bundle savings when a component becomes scarce, a substitution changes the offer or stock must ship from another location.",
  searchTitle: "Bundle Savings When Stock Availability Changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/smaller-bundle-processing-costs",
    "/company/blog/choosing-an-ecommerce-shopping-cart-for-your-store",
  ],
  sections: [
    { id: "scarce-component", title: "One component can become the real limit" },
    { id: "available-is-not-ready", title: "Available stock is not necessarily a ready parcel" },
    { id: "changed-offer", title: "Change the offer deliberately" },
  ],
  sources: [
    { label: "Shopify: Bundle inventory and shipping considerations", href: "https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations" },
    { label: "Shopify: Bundle location tracking and price updates", href: "https://help.shopify.com/en/manual/products/bundles/shopify-bundles" },
    { label: "OpenStax: Decisions when resources are constrained", href: "https://openstax.org/books/principles-managerial-accounting/pages/10-6-evaluate-and-determine-how-to-make-decisions-when-resources-are-constrained" },
  ],
};
