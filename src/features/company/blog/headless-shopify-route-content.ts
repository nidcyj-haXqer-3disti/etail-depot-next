import type { BlogArticle } from "./content";

export const headlessShopifyRouteArticle: BlogArticle = {
  path: "/company/blog/headless-shopify-payment-route",
  title: "Choose the checkout before commissioning a headless Shopify store",
  description: "A custom Shopify storefront still needs a supported route from cart to payment and order. Establish that route before approving the build.",
  summary: "The storefront can look entirely your own while checkout follows Shopify’s supported payment setup. Make that boundary clear before buying custom development.",
  searchTitle: "Headless Shopify Stores and Supported Payment Routes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/integrate-a-payment-gateway-into-a-website", "/company/blog/change-processor-keep-shopping-cart"],
  sections: [
    { id: "name-the-checkout", title: "Make the payment route part of the proposal" },
    { id: "preserve-the-purchase", title: "The handoff has to preserve the purchase" },
    { id: "a-different-arrangement", title: "An embedded payment form changes the question" },
    { id: "accept-the-operating-store", title: "Accept a store your team can operate" },
  ],
  sources: [
    { label: "Shopify: Storefront carts, estimated costs and checkout URLs", href: "https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage" },
    { label: "Shopify: Configuring a supported payment provider", href: "https://help.shopify.com/en/manual/payments/third-party-providers/configuring-providers" },
    { label: "Visa Acceptance Solutions: Unified Checkout account enablement and integration", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/get-started/" },
  ],
};
