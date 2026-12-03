import type { BlogArticle } from "./content";

export const wooTestOrderCampaignsArticle: BlogArticle = {
  path: "/company/blog/woocommerce-test-orders-customer-campaigns",
  title: "A test purchase can become tomorrow’s customer campaign",
  description: "A WooCommerce test payment can still create marketing data. Verify audience destinations, purchase events and queued campaigns as part of the test boundary.",
  summary: "Blocking the receipt does not establish where a test customer’s purchase history went. Marketing and web teams need to agree what may reach their connected systems.",
  searchTitle: "Keeping WooCommerce Test Orders Out of Customer Email Campaigns",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-staging-live-payment-settings", "/company/blog/woocommerce-scheduled-actions-after-update"],
  sections: [
    { id: "the-order-becomes-data", title: "The order can become marketing data" },
    { id: "agree-the-destination", title: "Agree where the test is allowed to travel" },
    { id: "inspect-the-marketing-result", title: "Inspect the result beyond the inbox" },
    { id: "close-the-test", title: "Close the test in every affected system" },
  ],
  sources: [
    { label: "WooCommerce: Test orders and connected integrations", href: "https://woocommerce.com/document/managing-orders/testing-orders/" },
    { label: "Mailchimp: WooCommerce customer and order synchronization", href: "https://mailchimp.com/help/connect-or-disconnect-mailchimp-for-woocommerce/" },
    { label: "Klaviyo: Checking WooCommerce test events and list membership", href: "https://help.klaviyo.com/hc/en-us/articles/115005255808" },
  ],
};
