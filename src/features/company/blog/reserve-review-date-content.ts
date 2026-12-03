import type { BlogArticle } from "./content";

export const reserveReviewDateArticle: BlogArticle = {
  path: "/company/blog/merchant-reserve-review-date-passed",
  title: "The reserve review date passed. What was decided?",
  description: "A review date is not necessarily a release date. Ask for the decision, current reserve conditions and unresolved questions before relying on the money.",
  summary: "The calendar reminder says follow up. Finance needs something more useful: which conditions still apply, what changed and what must happen before funds can move.",
  searchTitle: "What to Ask When a Merchant Reserve Review Date Passes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/respond-merchant-underwriting-questions", "/company/blog/retain-merchant-approval-records"],
  sections: [
    { id: "which-date-passed", title: "First establish which date passed" },
    { id: "decision-not-reassurance", title: "Ask for a decision the business can use" },
    { id: "finance-needs-current-terms", title: "Give finance the current position" },
  ],
  sources: [
    { label: "Stripe: Reserve reviews and possible changes", href: "https://support.stripe.com/questions/reserves-frequently-asked-questions" },
    { label: "Trolleys: Reserve notices and changes", href: "/company/legal/payouts-and-reserves#reserves" },
    { label: "Trolleys: Review, release and closure", href: "/company/legal/payouts-and-reserves#release" },
    { label: "Trolleys: Information required in a reserve notice", href: "/company/legal/payouts-and-reserves#reserve-notice" },
  ],
};
