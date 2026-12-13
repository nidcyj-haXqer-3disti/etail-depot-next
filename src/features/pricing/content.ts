import { merchantAccountGuidance } from "../../shared/site/merchant-account-guidance";
import { hostedServices } from "@/shared/site/hosted-services";
import type { CommercialPage } from "@/shared/ui/page-content-types";

const pricingJourneys = [
  { id: "switch-provider-plan", title: "Switch payment providers", href: "/use-cases/switch-merchant-services", text: "Bring a recent statement and your contract terms. Compare processing and exit costs, then plan the checkout change." },
  { id: "store-account-plan", title: "Add another store or DBA", href: "/use-cases/online-businesses#plan-your-store", text: "Adding a website is different from opening another DBA. Confirm which merchant accounts you need and the terms for each." },
  { id: "approved-checkout-plan", title: "Connect an approved account", href: "/developers/getting-started#checkout", text: "Match your store’s welcome details, choose your platform and complete the payment checks before launch." },
] as const;

export const pricingContent = {
    label: "Pricing", title: "Trolleys Credit Card Processing Fees",
    description: "Review Trolleys’ credit card processing fees, estimate the cost of domestic online payments and check additional charges, ACH pricing and platform terms.",
    heading: "Clear pricing for card processing.",
    intro: "Estimate your online card processing costs and review the charges that apply to your business. Compare account terms before you apply or switch providers.",
    action: { label: merchantAccountGuidance.entryLabel, href: hostedServices.payments.registrationUrl },
    secondaryAction: { label: "Discuss your processing costs", href: "/company/contact#payment-review" },
    note: merchantAccountGuidance.application,
    art: { title: "A complete view of payment costs", caption: "The card processing estimate is not a guaranteed bank deposit.", steps: [
      { title: "Card processing", detail: "Percentage plus a fixed fee" }, { title: "Other charges", detail: "Payment type · account activity" }, { title: "Account terms", detail: "ACH · platform · payout schedule" },
    ] },
    sections: [{ title: "ACH and platform pricing.", intro: "ACH payments and software partnerships have separate pricing and account terms.", items: [
      { title: "ACH payments", text: "Confirm your ACH pricing, payout terms, authorization requirements, return handling and other charges. Available options depend on your account." },
      { title: "Software partnerships", href: "/company/contact#platforms", text: "Platform pricing reflects your integration, implementation costs and support responsibilities. Access and commercial terms are confirmed before launch." },
      { title: "Payouts and account conditions", text: "Read the payout schedule and any reserve or hold conditions in your merchant agreement. A fee estimate cannot predict when a deposit will arrive or every adjustment applied to it." },
    ] }, { id: "next-step", title: "What are you planning?", intro: "A new provider, another store and an approved account need different next steps.", items: pricingJourneys }],
  } as const satisfies CommercialPage;
