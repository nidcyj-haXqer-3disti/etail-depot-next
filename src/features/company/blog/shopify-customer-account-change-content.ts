import type { BlogArticle } from "./content";

export const shopifyCustomerAccountChangeArticle: BlogArticle = {
  path: "/company/blog/shopify-customer-account-payment-continuity",
  title: "The customer signed in. Can they still finish the same task?",
  description: "A Shopify customer account upgrade should preserve the work existing buyers need to do, including finding an unpaid order, using eligible credit and managing supported payment arrangements.",
  summary: "Accept a customer account change through real customer tasks and their payment records, with the store’s plan, apps and provider capabilities kept explicit.",
  searchTitle: "Testing Shopify Customer Account Changes Against Payment Flows",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/shopify-draft-order-payment-test", "/company/blog/shopify-payment-app-update-merchant-action"],
  sections: [
    { id: "bring-an-existing-task", title: "Bring an existing customer task to the review" },
    { id: "check-the-entitlement", title: "A familiar screen does not establish the available payment features" },
    { id: "accept-the-whole-journey", title: "Accept the journey beyond sign in" },
  ],
  sources: [
    { label: "Shopify: Upgrading customer accounts", href: "https://help.shopify.com/en/manual/customers/customer-accounts/upgrade" },
    { label: "Shopify: Customer account customization and order payments", href: "https://help.shopify.com/en/manual/customers/customer-accounts/upgrade/customization-options" },
    { label: "Shopify: Saved payment method eligibility", href: "https://help.shopify.com/en/manual/customers/customer-accounts/manage" },
    { label: "Shopify: Store credit access and currency conditions", href: "https://help.shopify.com/en/manual/customers/store-credit" },
  ],
};
