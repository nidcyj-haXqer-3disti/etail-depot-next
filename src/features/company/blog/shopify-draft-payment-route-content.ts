import type { BlogArticle } from "./content";

export const shopifyDraftPaymentRouteArticle: BlogArticle = {
  path: "/company/blog/shopify-draft-order-payment-test",
  title: "Test the invoice link your customer will actually use.",
  description: "A successful storefront purchase does not prove a Shopify draft order invoice works with the same provider, pricing choices and payment records.",
  summary: "Keep the draft, the customer’s checkout and the verified payment distinct when accepting an invoice payment workflow for Shopify.",
  searchTitle: "Testing Shopify draft order payments with your provider",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/manual-payment-override-fulfillment", "/company/blog/shopify-payment-test-final-amount"],
  sections: [
    { id: "which-payment-route", title: "Name the route being tested" },
    { id: "invoice-purchase", title: "The link must still describe the agreed purchase" },
    { id: "finish-with-evidence", title: "Finish with the order and the payment" },
  ],
  sources: [
    { label: "Shopify: Getting paid for draft orders", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid" },
    { label: "Shopify: Sending draft order invoices", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/send-draft" },
    { label: "Cybersource: Shopify test and production apps", href: "https://developer.cybersource.com/technology-partners/Shopify_Managed.html" },
  ],
};
