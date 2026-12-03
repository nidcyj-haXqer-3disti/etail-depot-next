import type { BlogArticle } from "./content";

export const checkoutExperimentOrdersArticle: BlogArticle = {
  path: "/company/blog/checkout-experiment-enough-orders",
  title: "Choose a checkout test your store can learn from.",
  description: "Before splitting checkout traffic, check whether enough eligible shoppers and completed orders can arrive to answer the decision within a useful period.",
  summary: "A busy website can still have too few relevant purchases for a small checkout experiment. Plan the effect, sample and stopping rule before selecting a test.",
  searchTitle: "Choosing a Checkout Experiment with Enough Orders",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/checkout-upsell-contribution",
    "/company/blog/one-page-checkout-vs-multistep-checkout",
  ],
  sections: [
    { id: "commercial-question", title: "Start with the decision the result must support" },
    { id: "eligible-traffic", title: "Count the traffic that can answer it" },
    { id: "useful-ending", title: "Decide what an inconclusive result will mean" },
  ],
  sources: [
    { label: "NIST: Sample size, detectable differences and statistical power", href: "https://itl.nist.gov/div898/handbook/prc/section2/prc242.htm" },
    { label: "Microsoft Research: Planning trustworthy experiments", href: "https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/" },
    { label: "Microsoft Research: Monitoring experiments and early results", href: "https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/" },
  ],
};
