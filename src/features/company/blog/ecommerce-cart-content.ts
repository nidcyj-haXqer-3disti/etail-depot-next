import type { BlogArticle } from "./content";

/** Archive G1459, adapted with current cart, checkout and maintenance guidance. */
export const ecommerceCartArticle: BlogArticle = {
  path: "/company/blog/choosing-an-ecommerce-shopping-cart-for-your-store",
  title: "Choosing an ecommerce shopping cart for your store",
  description: "A basket qualifies for a discount until the customer removes one item. Whether the cart recalculates the price, explains the change and sends the correct total to payment tells you more than its product demo. Choose an ecommerce shopping cart by testing the baskets your store will actually sell.",
  summary: "Choose an ecommerce shopping cart by testing product options, stock, discounts, delivery and mobile use. Compare maintenance needs before committing.",
  searchTitle: "Choosing an ecommerce shopping cart for your store",
  relatedPaths: ["/company/blog/ecommerce-payment-processing", "/company/blog/optimize-your-mobile-checkout-experience"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "map-rules", title: "Start with the baskets you sell" },
    { id: "change-test", title: "Test what happens when the basket changes" },
    { id: "evaluation", title: "Try the same baskets in each cart" },
    { id: "ownership", title: "Choose the amount of control you can maintain" },
  ],
  sources: [
    { label: "Stripe: Shopping cart choices and operating costs", href: "https://stripe.com/resources/more/ecommerce-shopping-cart" },
    { label: "Shopify: Checkout and inventory checks", href: "https://help.shopify.com/en/manual/checkout-settings" },
    { label: "Shopify: Combining discounts", href: "https://help.shopify.com/en/manual/discounts/discount-combinations" },
    { label: "W3C: Clear form feedback and error messages", href: "https://www.w3.org/WAI/tutorials/forms/notifications/" },
    { label: "WooCommerce: Backups, updates and store testing", href: "https://woocommerce.com/document/how-to-update-woocommerce/" },
  ],
};
