import type { BlogArticle } from "./content";

export const capturedOrderEditsArticle: BlogArticle = {
  path: "/company/blog/order-edits-after-payment-capture",
  title: "Changing a paid order takes more than a new total",
  description: "An edited order can leave money to collect or return. Keep the original payment, the customer’s revised agreement and the warehouse instruction connected.",
  summary: "Changing a paid order requires more than a new total. Follow the balance, confirm the payment adjustment and make sure fulfillment receives the revision.",
  searchTitle: "Editing an Order After Payment Capture",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-capture", "/company/blog/card-payment-refunds"],
  sections: [
    { id: "one-order-two-records", title: "A new total does not rewrite a payment" },
    { id: "agree-the-whole-change", title: "Agree to the whole change" },
    { id: "close-the-adjustment", title: "Finish the financial adjustment" },
    { id: "send-the-right-order", title: "Make sure the warehouse gets the same answer" },
  ],
  sources: [
    { label: "Shopify: Payments and refunds after an order edit", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/discounts" },
    { label: "Shopify: Order editing and fulfillment considerations", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations" },
    { label: "Etail Depot: Payment adjustments and confirmed results", href: "/developers/api-reference#refunds-and-disputes" },
  ],
};
