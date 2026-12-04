import type { CommercialPage } from "@/shared/ui/page-content-types";

export const switchMerchantServicesContent = {
  label: "Switch merchant services",
  title: "Switch Payment Providers for Your Online Business",
  description: "Switch from Stripe or another payment provider with a plan for costs, checkout and responsibilities. Explore Trolleys for your US online business.",
  heading: "Switch payment providers. With a clear plan.",
  intro: "Before you move payments, understand the costs, checkout changes and work involved. Trolleys, an Etail Depot service, helps your US online business review the account fit and plan the connection with your web team.",
  action: { label: "Plan your switch", href: "/company/contact#payment-review" },
  secondaryAction: { label: "Already with Trolleys? Get account support", href: "/company/contact#account-support" },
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
      title: "What we work through with you.",
      intro: "Start with your website, checkout platform and reason for changing providers. Have your recent processing statements and current terms available for a fuller comparison. If your account was declined or restricted, tell us what the provider’s notice says.",
      items: [
        { title: "Costs for your business", href: "/pricing", text: "Review the Trolleys fees and account terms that apply to how you sell. Compare them with your current charges, payout conditions, reserves and any exit costs before deciding whether to move." },
        { title: "A connection that fits your website", href: "/developers/getting-started#checkout", text: "Identify the supported path for Shopify, WooCommerce or a custom website. Confirm the payment methods your account can use and what your store administrator or web team will configure." },
        { title: "Agree who handles each step", href: "/developers/getting-started#complete-payment", text: "After approval, our implementation team confirms the store’s merchant and gateway details, access and payment features. Your web team or store administrator connects checkout. Agree the tests and launch checks before moving new payments." },
      ],
    },
    {
      id: "service-section-3",
      title: "New payments. Existing obligations.",
      items: [
        { title: "Saved cards and subscriptions", href: "/company/blog/switch-payment-processors#map-what-moves", text: "Ask both providers what can transfer and whether customers need to update their payment details. Tokens, wallet credentials, subscription arrangements and consent records do not move automatically." },
        { title: "Earlier orders and funds", href: "/company/blog/switch-payment-processors#keep-old-payments-accessible", text: "Keep access to previous orders and payment records. Your previous provider’s terms still apply to refunds, disputes, reserves and unsettled payments. A new account does not release funds held by another provider." },
        { title: "Test before moving new payments", href: "/developers/testing#production-readiness", text: "After approval, verify checkout, order updates, refunds and any recurring payments. Agree when new payments will switch and how earlier obligations will be handled before closing the previous account." },
      ],
    },
  ],
} as const satisfies CommercialPage;
