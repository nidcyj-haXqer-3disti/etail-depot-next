import type { BlogArticle } from "./content";

export const campaignCheckoutControlsArticle: BlogArticle = {
  path: "/company/blog/sales-campaign-checkout-traffic-controls",
  title: "The campaign worked. Then checkout started saying no.",
  description: "A sales surge can expose payment limits and overbroad bot controls. Protect the checkout while finding out why genuine customers cannot finish their purchases.",
  summary: "Marketing brought the buyers. Now someone has to distinguish a capacity problem, an account restriction and a security decision without switching off the protections.",
  searchTitle: "Flash Sales, Checkout Limits and Legitimate Payment Traffic",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/api-rate-limiting", "/company/blog/card-testing-payment-attempts-without-orders"],
  sections: [
    { id: "different-limits", title: "Several limits can produce the same unhappy customer" },
    { id: "real-customers", title: "A crowd is not one customer trying again" },
    { id: "keep-the-sale-working", title: "Judge the repair by the purchases it lets work" },
  ],
  sources: [
    { label: "Stripe: API limits, concurrency and flash sales", href: "https://docs.stripe.com/rate-limits" },
    { label: "Stripe: Card testing controls and legitimate traffic", href: "https://docs.stripe.com/disputes/prevention/card-testing" },
    { label: "W3C: CAPTCHA alternatives and accessibility", href: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html" },
    { label: "Trolleys: Approved activity and material account changes", href: "/company/legal/merchant-services#approval" },
  ],
};
