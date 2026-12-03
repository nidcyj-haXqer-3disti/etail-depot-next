import type { BlogArticle } from "./content";

export const freeShippingThresholdArticle: BlogArticle = {
  path: "/company/blog/free-shipping-threshold-margin",
  title: "Free shipping brought a bigger order. It left less money.",
  description: "A customer adds one more item to avoid the delivery charge. Your sales report calls that a bigger basket. Whether it is a better order depends on what the extra item earns and what you have just agreed to pay.",
  summary: "Set a free shipping threshold using product margins, delivery costs and payment fees. A worked comparison shows why a larger basket can contribute less.",
  searchTitle: "Free Shipping Thresholds: Calculate the Margin Before the Offer",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/ecommerce-discounts",
    "/company/blog/processing-fees-on-shipping-and-tax",
  ],
  sections: [
    { id: "the-order", title: "Where the extra money went" },
    { id: "the-threshold", title: "The basket behind the threshold" },
    { id: "the-result", title: "What would make the offer worthwhile?" },
  ],
  sources: [
    { label: "Shopify: Shipping rates and minimum order amounts", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates" },
    { label: "Shopify: Combined rates across shipping profiles", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/combined-shipping-rates" },
    { label: "UPS: Package dimensions and shipping charge corrections", href: "https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight/avoid-additional-shipping-fees" },
  ],
};
