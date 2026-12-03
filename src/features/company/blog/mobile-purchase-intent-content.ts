import type { BlogArticle } from "./content";

export const mobilePurchaseIntentArticle: BlogArticle = {
  path: "/company/blog/mobile-purchase-intent-checkout-friction",
  title: "Which mobile shoppers are getting stuck?",
  description: "A lower mobile purchase rate can reflect who arrived, where they stopped or a checkout fault. Separate those questions before choosing a redesign.",
  summary: "Follow comparable shoppers into checkout and inspect device groups separately. A worked example shows how a better overall rate can hide worsening completion on every device.",
  searchTitle: "Mobile Purchase Intent and Checkout Friction",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/cart-abandonment-vs-checkout-abandonment",
    "/company/blog/optimize-your-mobile-checkout-experience",
  ],
  sections: [
    { id: "before-checkout", title: "Find the point where the journeys separate" },
    { id: "device-mix", title: "The total can hide a problem in every group" },
    { id: "next-investigation", title: "Give the next investigation a specific job" },
  ],
  sources: [
    { label: "Google Analytics: Funnel exploration and device breakdowns", href: "https://support.google.com/analytics/answer/9327974" },
    { label: "Google Analytics: User acquisition and session acquisition", href: "https://support.google.com/analytics/answer/12922540" },
  ],
};
