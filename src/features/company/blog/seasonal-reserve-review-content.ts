import type { BlogArticle } from "./content";

export const seasonalReserveReviewArticle: BlogArticle = {
  path: "/company/blog/seasonal-store-closure-reserve-review",
  title: "The season ended. The customer obligations did not.",
  description: "A seasonal store can stop selling while orders, refunds and disputes still need attention. Show what remains when discussing a merchant reserve review.",
  summary: "Closing checkout changes tomorrow’s sales. A useful reserve discussion explains what happened to the customers who already paid, and who will look after the remaining work.",
  searchTitle: "Seasonal Store Closures and Merchant Reserve Reviews",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/seasonal-sales-payment-review", "/company/blog/explain-fulfillment-merchant-review"],
  sections: [
    { id: "orders-after-the-season", title: "Start with the orders, not the closed sign" },
    { id: "keep-someone-responsible", title: "The customers still need someone at the other end" },
    { id: "next-season-cash", title: "Do not spend the expected release twice" },
  ],
  sources: [
    { label: "PayPal US: Reserve review factors and delivery obligations", href: "https://www.paypal.com/us/cshelp/article/why-is-my-money-being-held-in-reserve-help392" },
    { label: "Stripe: Reserve reviews, refunds and disputes", href: "https://support.stripe.com/questions/reserves-frequently-asked-questions" },
    { label: "Trolleys: Reserve notices and restrictions", href: "/company/legal/payouts-and-reserves#reserves" },
    { label: "Trolleys: Review, release and closure", href: "/company/legal/payouts-and-reserves#release" },
  ],
};
