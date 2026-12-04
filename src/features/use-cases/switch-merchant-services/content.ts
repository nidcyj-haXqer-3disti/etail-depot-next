import type { CommercialPage } from "@/shared/ui/page-content-types";

export const switchMerchantServicesContent = {
  label: "Switch merchant services",
  title: "Switch Payment Providers for Your Online Business",
  description: "Explore Trolleys as an alternative to Stripe or your current payment provider. Compare costs, checkout setup and support for your US online business.",
  heading: "Switch payment providers. With a clear plan.",
  intro: "Moving from Stripe or another provider? Start with what needs to improve: total costs, checkout compatibility or support. See whether Trolleys, an Etail Depot service, fits your US online business.",
  action: { label: "Discuss your switch", href: "/company/contact#payment-review" },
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
      title: "How Trolleys helps you switch.",
      intro: "Bring your website, recent processing statements and current provider terms. Tell us what you sell, your monthly volume and why you want to move. If your account was declined or restricted, include the provider’s notice.",
      items: [
        { title: "Review costs and account fit", href: "/pricing", text: "Our team discusses your processing needs and the applicable Trolleys fees and account terms. Compare total fees, payment methods, payout timing, reserves, holds and support. Check any notice period or exit costs with your current provider before deciding." },
        { title: "Confirm your checkout options", href: "/developers/getting-started#checkout", text: "We help identify the connection for Shopify, WooCommerce or a custom website. Confirm compatibility and the available payment methods, then agree what you or your web team will configure." },
        { title: "Prepare for launch after approval", href: "/developers/getting-started#complete-payment", text: "Our implementation team confirms the store’s merchant and gateway accounts, required access and payment features. Your web team or store administrator connects checkout. Together, we agree the testing and launch checks before moving new payments." },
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
