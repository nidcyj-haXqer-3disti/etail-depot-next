import type { BlogArticle } from "./content";

export const wooCheckoutCompatibilityArticle: BlogArticle = {
  path: "/company/blog/woocommerce-payment-checkout-compatibility",
  title: "Choose the WooCommerce checkout your payment connection supports",
  description: "Block and classic checkout need the right payment integration. Confirm the exact plugin, account and customizations before committing to a WooCommerce setup.",
  summary: "A payment plugin can be installed without every checkout component being ready. Judge the proposed connection by the purchase and staff workflow it supports.",
  searchTitle: "WooCommerce Gateway Compatibility with Block and Classic Checkout",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/change-processor-keep-shopping-cart", "/company/blog/woocommerce-custom-checkout-purchase-details"],
  sections: [
    { id: "name-the-connection", title: "Start with the exact connection" },
    { id: "choose-the-checkout", title: "Block and classic checkout are different integration choices" },
    { id: "match-the-identifiers", title: "The visible payment name does not establish the connection" },
    { id: "accept-the-workflow", title: "Buy the workflow your team needs" },
  ],
  sources: [
    { label: "WooCommerce: Visa Acceptance Solutions support and requirements", href: "https://woocommerce.com/document/visa-acceptance-solutions/" },
    { label: "WooCommerce: Checkout block compatibility and classic checkout", href: "https://woocommerce.com/document/woocommerce-store-editing/customizing-cart-and-checkout/" },
    { label: "WooCommerce: Payment method registration and processing identifiers", href: "https://developer.woocommerce.com/docs/block-development/extensible-blocks/cart-and-checkout-blocks/checkout-payment-methods/payment-method-integration/" },
  ],
};
