import type { CommercialPage } from "@/shared/ui/page-content-types";

export const switchMerchantServicesContent = {
  label: "Switch merchant services",
  title: "Switch Payment Providers for Your Online Business",
  description: "Explore Trolleys as an alternative to Stripe or your current payment provider. Compare costs, checkout setup and support for your US online business.",
  heading: "Switch payment providers. With a clear plan.",
  intro: "Moving from Stripe or another provider? Find out whether Trolleys, an Etail Depot service, fits your US online business. Review costs, checkout setup and support before you move.",
  action: { label: "Discuss your switch", href: "/company/contact#payment-review" },
  note: "New accounts require review and approval. Etail Depot is independent of Stripe.",
  art: {
    layout: "transition",
    title: "Plan your move to Trolleys.",
    caption: "Connect and test your new checkout after approval. Keep access to previous payments and outstanding obligations.",
    steps: [
      { title: "Current provider", detail: "Existing payments and open obligations" },
      { title: "Review the fit", detail: "Account terms, checkout and support" },
      { title: "Connect and test", detail: "New payments after approval and setup" },
    ],
  },
  sections: [
    {
      title: "Before you switch.",
      items: [
        { title: "Your business", text: "Share your website, what you sell, monthly volume and your reason for moving. Bring recent processing statements and current provider terms. If your account was declined or restricted, include the provider’s notice." },
        { title: "Costs and account terms", href: "/pricing", text: "Compare total fees, payment methods, payout timing, reserves and holds. Include any notice period or exit costs with your current provider, and confirm who will support your account." },
        { title: "Your website and checkout", href: "/developers/getting-started#checkout", text: "Confirm whether your current store can connect to Trolleys and what needs to change. Agree who handles setup, what your web team needs to do and when testing can begin." },
      ],
    },
    {
      id: "service-section-3",
      title: "New payments. Existing obligations.",
      items: [
        { title: "Saved cards and subscriptions", text: "Ask both providers what can transfer and whether customers need to update their payment details. Tokens, wallet credentials, subscription arrangements and consent records do not move automatically." },
        { title: "Earlier orders and funds", text: "Keep access to previous orders and payment records. Your previous provider’s terms still apply to refunds, disputes, reserves and unsettled payments. A new account does not release funds held by another provider." },
        { title: "Test before moving new payments", href: "/developers/testing#production-readiness", text: "After approval, verify checkout, order updates, refunds and any recurring payments. Agree when new payments will switch and how earlier obligations will be handled before closing the previous account." },
      ],
    },
  ],
} as const satisfies CommercialPage;
