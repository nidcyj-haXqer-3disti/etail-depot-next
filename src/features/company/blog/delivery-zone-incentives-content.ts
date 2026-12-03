import type { BlogArticle } from "./content";

export const deliveryZoneIncentivesArticle: BlogArticle = {
  path: "/company/blog/delivery-zone-cart-incentives",
  title: "The same shipping offer can leave two very different orders.",
  description: "A distant delivery can cost more without making the customer less valuable. Set the incentive by separating the cost of serving the order from the extra cost of winning it.",
  summary: "Compare delivery zones using actual order contribution, the shipping charge waived and the customer promise your store can support.",
  searchTitle: "Cart Incentives for Expensive Delivery Zones",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: [
    "/company/blog/free-shipping-threshold-margin",
    "/company/blog/heavy-carts-free-shipping-costs",
  ],
  sections: [
    { id: "two-costs", title: "The delivery cost and the offer cost are different" },
    { id: "choose-the-policy", title: "Decide what the business is willing to fund" },
    { id: "before-the-address", title: "The promise starts before you know the address" },
  ],
  sources: [
    { label: "Shopify: Shipping zones, rates and address eligibility", href: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates" },
    { label: "WooCommerce: Free shipping by zone and minimum order", href: "https://woocommerce.com/document/free-shipping/" },
    { label: "OpenStax: Contribution after variable costs", href: "https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin" },
  ],
};
