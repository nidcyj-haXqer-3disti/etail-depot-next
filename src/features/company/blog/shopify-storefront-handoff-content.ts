import type { BlogArticle } from "./content";

export const shopifyStorefrontHandoffArticle: BlogArticle = {
  path: "/company/blog/shopify-theme-checkout-handoff",
  title: "The new Shopify theme has to preserve the sale.",
  description: "A theme preview can look right while a product option, cart instruction or checkout extension no longer carries the customer’s choice into the order.",
  summary: "Judge a Shopify theme or payment change by the complete purchase it preserves, including product apps, cart drawers, accelerated routes and checkout extensions.",
  searchTitle: "Testing Shopify themes, cart drawers and product apps before checkout changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/choosing-an-ecommerce-shopping-cart-for-your-store", "/company/blog/product-page-wallet-checkout-cart"],
  sections: [
    { id: "what-the-theme-controls", title: "A theme change has a boundary" },
    { id: "carry-the-choice", title: "Follow the choice beyond the cart drawer" },
    { id: "checkout-extension", title: "An installed checkout extension needs its own review" },
    { id: "evidence-before-publishing", title: "Approve the order the new experience creates" },
  ],
  sources: [
    { label: "Shopify: Updating themes", href: "https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes" },
    { label: "Shopify: Extending themes with apps", href: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps" },
    { label: "Shopify: Accelerated checkout compatibility", href: "https://help.shopify.com/en/manual/online-store/dynamic-checkout/dynamic-checkout" },
    { label: "Shopify: Checkout UI extensions", href: "https://shopify.dev/docs/api/checkout-ui-extensions/latest" },
  ],
};
