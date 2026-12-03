import type { BlogArticle } from "./content";

export const promotionOrderReviewArticle: BlogArticle = {
  path: "/company/blog/checkout-review-before-seasonal-promotion",
  title: "The campaign is ready. Has anyone bought the offer?",
  description: "Before a seasonal promotion, follow the advertised offer through checkout, payment and fulfillment. Test the changed promise, not just the usual order.",
  summary: "A working store can still sell a promotion incorrectly. The useful final review starts with the campaign the customer will see and ends with the order your team must deliver.",
  searchTitle: "Review Checkout Before a Seasonal Promotion Launches",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/ecommerce-discounts", "/company/blog/payment-gateway-testing"],
  sections: [
    { id: "changed-promise", title: "Follow the promise that changed" },
    { id: "whole-order", title: "The payment result is one part of the purchase" },
    { id: "launch-decision", title: "Decide what would stop the launch" },
  ],
  sources: [
    { label: "Shopify: Test orders across discounts, payment methods and fulfillment", href: "https://help.shopify.com/en/manual/intro-to-shopify/plus-launch-checklist" },
    { label: "Shopify: Supported test orders and payment test mode before launch", href: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-prepare-for-launch" },
  ],
};
