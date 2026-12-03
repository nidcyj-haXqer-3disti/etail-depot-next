import type { BlogArticle } from "./content";

export const heavyCartShippingArticle: BlogArticle = {
  path: "/company/blog/heavy-carts-free-shipping-costs",
  title: "The extra item that made free shipping too expensive.",
  description: "The order already qualifies for free shipping. Then the customer adds another item. It looks like welcome extra revenue until the packing team discovers that the purchase no longer fits the shipment you priced.",
  summary: "Heavier carts can need larger boxes, extra handling or a second parcel. See when the added shipping cost exceeds the margin on the extra item.",
  searchTitle: "Heavy Carts and Free Shipping: When Added Items Cost More",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/free-shipping-threshold-margin",
    "/company/blog/ecommerce-shipping-efficiency",
  ],
  sections: [
    { id: "another-parcel", title: "One more item, a different shipment" },
    { id: "packing-change", title: "Find the point where packing changes" },
    { id: "the-offer", title: "Fix the offer before the customer pays" },
  ],
  sources: [
    { label: "UPS: Dimensional weight and shipping charge corrections", href: "https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight/avoid-additional-shipping-fees" },
    { label: "Shopify: Shipping rates across profiles and fulfillment locations", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/combined-shipping-rates" },
  ],
};
