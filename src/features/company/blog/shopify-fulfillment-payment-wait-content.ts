import type { BlogArticle } from "./content";

export const shopifyFulfillmentPaymentWaitArticle: BlogArticle = {
  path: "/company/blog/shopify-fulfillment-payment-trigger-conflict",
  title: "The warehouse is waiting for payment. Payment is waiting for the warehouse.",
  description: "Capturing at fulfillment can conflict with an app that starts work only on paid orders. Confirm the complete sequence before changing Shopify payment settings.",
  summary: "Two sensible automation rules can leave an order unable to progress. Give payment capture and fulfillment release one compatible sequence and clear ownership.",
  searchTitle: "Shopify Capture at Fulfillment and Paid Order App Triggers",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/split-warehouse-payment-responsibility", "/company/blog/manual-payment-override-fulfillment"],
  sections: [
    { id: "two-waiting-rules", title: "Read the two rules together" },
    { id: "an-honest-next-step", title: "Give the order an honest next step" },
    { id: "test-the-transition", title: "Prove the sequence before changing the working store" },
  ],
  sources: [
    { label: "Shopify: Capture timing and fulfillment app limitations", href: "https://help.shopify.com/en/manual/payments/payment-authorization/" },
    { label: "Shopify: App fulfillment requests", href: "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/app-fulfillment" },
    { label: "Shopify: Marking a draft order paid", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid" },
  ],
};
