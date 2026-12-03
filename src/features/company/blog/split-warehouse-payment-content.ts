import type { BlogArticle } from "./content";

export const splitWarehousePaymentArticle: BlogArticle = {
  path: "/company/blog/split-warehouse-payment-responsibility",
  title: "When one order leaves two warehouses",
  description: "Split shipments need a shared payment decision. Connect each parcel to its amount and capture result without letting separate warehouses collect the same order twice.",
  summary: "A warehouse can finish its assignment while the order still has money to collect, release or investigate. Someone has to own the whole purchase.",
  searchTitle: "Split Shipment Payments: Warehouse Responsibility and Capture Records",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-capture", "/company/blog/payment-capture-override-authority"],
  sections: [
    { id: "one-commercial-order", title: "Shipping responsibility can split. Payment responsibility cannot disappear." },
    { id: "amount-behind-each-parcel", title: "Each parcel needs an amount that can be explained" },
    { id: "own-the-unfinished-part", title: "The remaining shipment is where the policy gets tested" },
  ],
  sources: [
    { label: "Shopify: Order routing across fulfillment locations", href: "https://help.shopify.com/en/manual/inventory-and-locations/locations/fulfillment" },
    { label: "Shopify: Capture settings and fulfillment limitations", href: "https://help.shopify.com/en/manual/payments/payment-authorization" },
    { label: "Cybersource: Partial fulfillment and capture records", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html" },
    { label: "Stripe: Multiple captures and shipment communication", href: "https://docs.stripe.com/payments/multicapture" },
  ],
};
