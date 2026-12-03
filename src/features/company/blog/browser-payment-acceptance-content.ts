import type { BlogArticle } from "./content";

export const browserPaymentAcceptanceArticle: BlogArticle = {
  path: "/company/blog/checkout-browser-restrictions-payment-fields",
  title: "The checkout works in your browser. What about the customer’s?",
  description: "A missing payment field is not a card decline. Test browser restrictions, security policies and recovery before asking customers to change how they browse.",
  summary: "The useful evidence is which part of payment failed under the customer’s browser conditions. Preserve protections and make the supported purchase usable after a correction.",
  searchTitle: "Checkout Browser Privacy, Blocked Payment Frames and Recovery",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/microform-checkout-reopening-fields", "/company/blog/optimize-your-mobile-checkout-experience"],
  sections: [
    { id: "name-the-failed-step", title: "Find the first step that did not happen" },
    { id: "keep-the-protection", title: "Repair the connection without removing the protection" },
    { id: "return-to-the-purchase", title: "The corrected page still has to be usable" },
    { id: "accept-customer-conditions", title: "Accept the purchase under customer conditions" },
  ],
  sources: [
    { label: "MDN: Browser restrictions on third party cookies", href: "https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies" },
    { label: "Cybersource: Unified Checkout security recommendations", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/configuration/security-recommendations/security-recommendations/" },
    { label: "W3C: Keyboard operation", href: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html" },
    { label: "W3C: Focus order that preserves meaning", href: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" },
  ],
};
