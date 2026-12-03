import type { BlogArticle } from "./content";

export const reserveGrowthArticle: BlogArticle = {
  path: "/company/blog/rolling-reserve-balance-growing-during-releases",
  title: "The reserve is releasing money. Why is the balance still growing?",
  description: "A rolling reserve can grow while older funds are released. Follow new withholding, release records and effective terms before planning around a lower balance.",
  summary: "The first release is welcome news. It does not mean the reserve has stopped taking in new funds, or that the amount left behind will now fall every week.",
  searchTitle: "Why a Rolling Reserve Can Grow While Funds Are Released",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/high-risk-merchant-accounts", "/company/blog/calculate-working-capital"],
  sections: [
    { id: "two-periods-at-once", title: "The balance contains more than one sales period" },
    { id: "the-rule-behind-the-balance", title: "The rule matters as much as the percentage" },
    { id: "follow-the-original-hold", title: "Keep the original hold attached to its terms" },
  ],
  sources: [
    { label: "Stripe: Fixed and rolling reserve arrangements", href: "https://support.stripe.com/topics/reserves" },
    { label: "PayPal: Rolling and minimum reserve definitions", href: "https://securepayments.paypal.com/us/brc/article/account-reserves" },
    { label: "Adyen: Rolling reserve changes and fund movement records", href: "https://docs.adyen.com/platforms/managed-risk/rolling-reserve" },
    { label: "Trolleys: Reserve calculations, notices and release conditions", href: "/company/legal/payouts-and-reserves" },
  ],
};
