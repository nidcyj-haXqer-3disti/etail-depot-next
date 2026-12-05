import type { BlogArticle } from "./content";

/** Archive G1509, adapted with current device licensing and billing guidance. */
export const embeddedSoftwareArticle: BlogArticle = {
  path: "/company/blog/embedded-software-monetization",
  title: "Embedded software monetization: pricing features inside devices",
  description: "A customer who buys a device needs to know which functions come with it and which depend on another purchase. Embedded software monetization prices those software rights through licenses, subscriptions or usage charges. The commercial model has to remain understandable when the device is offline, replaced or sold to a new owner.",
  summary: "Plan software pricing for physical devices. Compare licenses, subscriptions and usage billing, with clear rules for access, replacements and cancellation.",
  searchTitle: "Embedded software monetization: device pricing and access",
  relatedPaths: ["/company/blog/saas-payment-processing", "/company/blog/card-on-file"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "value", title: "Identify what continues to create value" },
    { id: "device-records", title: "Connect the device, customer and access rights" },
    { id: "billable-unit", title: "Specify what the bill counts" },
    { id: "lifecycle", title: "Design changes and endings before launch" },
  ],
  sources: [
    { label: "Stripe: Embedded software revenue models", href: "https://stripe.com/resources/more/embedded-software-monetization" },
    { label: "Stripe: Subscription and invoice states", href: "https://docs.stripe.com/billing/subscriptions/overview" },
    { label: "Stripe: Entitlements and application access", href: "https://docs.stripe.com/billing/entitlements" },
    { label: "Stripe: Recording usage and handling repeated or late events", href: "https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage-api" },
    { label: "Thales: License rights, enforcement, offline use and transfer", href: "https://cpl.thalesgroup.com/software-monetization/what-is-a-software-license-key" },
  ],
};
