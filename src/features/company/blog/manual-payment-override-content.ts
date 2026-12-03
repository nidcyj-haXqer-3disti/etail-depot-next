import type { BlogArticle } from "./content";

export const manualPaymentOverrideArticle: BlogArticle = {
  path: "/company/blog/manual-payment-override-fulfillment",
  title: "Marking an order paid can send a parcel before money arrives.",
  description: "A manual payment or fulfillment override can release goods without establishing collection. Trace the decision, stop unsupported dispatch and preserve the real payment history.",
  summary: "The employee who clears a blocked order may also start work in another system. The release needs evidence, authority and a result someone has checked.",
  searchTitle: "Manual Payment Overrides and Unpaid Orders Sent to Fulfillment",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/capture-failure-after-shipment", "/company/blog/consuming-webhooks"],
  sections: [
    { id: "what-the-button-did", title: "Find out what the override actually changed" },
    { id: "stop-the-release", title: "A shipping instruction needs its own stop" },
    { id: "record-the-decision", title: "Keep the reason behind the release" },
  ],
  sources: [
    { label: "Shopify: Marking a draft order paid does not collect payment again", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid" },
    { label: "Shopify: Fulfillment requests and confirmed cancellation", href: "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/app-fulfillment" },
    { label: "Shopify: Fulfillment holds and override restrictions", href: "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments" },
  ],
};
