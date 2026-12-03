import type { BlogArticle } from "./content";

export const buyerHistoryCheckoutArticle: BlogArticle = {
  path: "/company/blog/new-returning-buyers-checkout-friction",
  title: "A returning visitor may still be buying for the first time.",
  description: "Visit history, past orders and saved checkout details describe different customer relationships. Define each before comparing checkout friction for new and returning buyers.",
  summary: "Build a useful new versus returning buyer comparison without treating every guest as new or every recognized wallet customer as an existing buyer.",
  searchTitle: "Comparing New and Returning Buyer Checkout Friction",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/checkout-login-guest-purchase",
    "/company/blog/accelerated-guest-checkout",
  ],
  sections: [
    { id: "which-relationship", title: "Name the relationship you are measuring" },
    { id: "before-the-result", title: "Define the group before seeing the purchase" },
    { id: "different-obstacles", title: "Look for the work each buyer has to do" },
  ],
  sources: [
    { label: "Google Analytics: New and returning user definitions", href: "https://support.google.com/analytics/answer/12253918" },
    { label: "Shopify: Customer reports and order history", href: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports" },
    { label: "Microsoft Research: Stable experiment segments", href: "https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/" },
  ],
};
