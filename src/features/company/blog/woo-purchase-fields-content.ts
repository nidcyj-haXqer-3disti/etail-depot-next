import type { BlogArticle } from "./content";

export const wooPurchaseFieldsArticle: BlogArticle = {
  path: "/company/blog/woocommerce-custom-checkout-purchase-details",
  title: "The checkout field has moved. Did the purchase detail survive?",
  description: "Moving WooCommerce custom fields to block checkout changes more than their position. Preserve the required answer across express payments, order records and fulfillment.",
  summary: "A field is useful when the right answer reaches the person who needs it. Follow that answer through a checkout redesign instead of accepting a familiar label as proof.",
  searchTitle: "WooCommerce Custom Fields, Checkout Blocks and Express Payments",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-phone-company-fields", "/company/blog/woocommerce-payment-checkout-compatibility"],
  sections: [
    { id: "what-the-answer-belongs-to", title: "Decide what the answer belongs to" },
    { id: "replace-the-field", title: "Replace the field without losing its meaning" },
    { id: "follow-the-shortcut", title: "The express route must produce a complete purchase" },
    { id: "where-the-answer-is-used", title: "Finish where the answer is used" },
  ],
  sources: [
    { label: "WooCommerce: Additional checkout field storage and validation", href: "https://developer.woocommerce.com/docs/block-development/extensible-blocks/cart-and-checkout-blocks/additional-checkout-fields/" },
    { label: "WooCommerce: Checkout Field Editor compatibility", href: "https://woocommerce.com/document/checkout-field-editor/" },
    { label: "WooCommerce Stripe extension: Express entry points and custom fields", href: "https://woocommerce.com/document/stripe/setup-and-configuration/express-checkouts/" },
  ],
};
