import { merchantAccountGuidance } from "@/shared/site/merchant-account-guidance";
import { hostedServices } from "@/shared/site/hosted-services";
import { merchantServiceFacts } from "@/shared/site/product-facts";
import type { CommercialPage } from "@/shared/ui/page-content-types";

export const switchMerchantServicesContent = {
  label: "Switch merchant services",
  title: "Switch Payment Providers for Your Online Business",
  description: "Switch from Stripe or another payment processor to Trolleys. Compare fees, check saved cards and plan for refunds on earlier orders before moving checkout.",
  heading: "Switch payment providers. With a clear plan.",
  intro: "Moving your US online store to Trolleys, an Etail Depot service? We’ll help you check account requirements and plan the checkout change with your web team. Keep access to your previous provider for earlier orders.",
  action: { label: merchantAccountGuidance.entryLabel, href: hostedServices.payments.registrationUrl },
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
      title: "Know what changes for your business.",
      intro: "With Trolleys, your approved store has a merchant account for activity and funding, a Cybersource account for checkout, and an implementation team to help with the connection. Compare that setup with what you need from your next provider. Have your website, platform and current terms ready; include any decline or restriction notice if relevant.",
      items: [
        { title: "Compare the full cost", href: "/pricing", text: "Review the Trolleys fees and account terms that apply to how you sell. Compare them with your current charges, payout conditions, reserves and any exit costs before deciding whether to move." },
        { title: "See how your website connects", href: "/developers/getting-started#checkout", text: "Preview the setup guide for Shopify, WooCommerce or a custom website. See the account details and configuration each path needs, then confirm the payment methods available to your business." },
        { title: "Know who handles setup", href: merchantServiceFacts.accountHandoff.guide, text: merchantServiceFacts.accountHandoff.statement },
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
