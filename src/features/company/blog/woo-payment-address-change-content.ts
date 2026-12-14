import type { BlogArticle } from "./content";

export const wooPaymentAddressChangeArticle: BlogArticle = {
  path: "/company/blog/woocommerce-payment-callbacks-https-address-change",
  title: "A WooCommerce address change has to finish the payments already started",
  description: "Changing permalinks, a hostname or HTTPS routing can affect more than storefront pages. Preserve the supported payment callback, customer return and recovery paths through the change.",
  summary: "A working new storefront does not establish that payment messages still reach the right order. Plan the handoff around actual integration addresses and purchases already in progress.",
  searchTitle: "WooCommerce Payment Callbacks After Permalink and HTTPS Changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/consuming-webhooks", "/company/blog/woocommerce-maintenance-payment-request-access"],
  sections: [
    { id: "separate-the-addresses", title: "The storefront is only one destination" },
    { id: "secure-the-journey", title: "HTTPS needs a coherent purchase journey" },
    { id: "finish-earlier-attempts", title: "Keep earlier attempts in the handoff" },
    { id: "prove-the-arrival", title: "Verify the message and the resulting order" },
  ],
  sources: [
    { label: "WooCommerce: Plugin API callbacks", href: "https://developer.woocommerce.com/docs/extensions/core-concepts/woocommerce-plugin-api-callback" },
    { label: "WooCommerce: HTTPS settings, mixed content and redirect loops", href: "https://woocommerce.com/document/ssl-and-https/" },
    { label: "WooCommerce: Order notes and payment webhook troubleshooting", href: "https://woocommerce.com/document/managing-orders/troubleshooting-orders/" },
  ],
};
