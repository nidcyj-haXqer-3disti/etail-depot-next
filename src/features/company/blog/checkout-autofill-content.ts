import type { BlogArticle } from "./content";

export const checkoutAutofillArticle: BlogArticle = {
  path: "/company/blog/checkout-autofill-saved-card-fields",
  title: "The customer saved their card. Your checkout still asks them to start again.",
  description: "Browser autofill, a saved payment method and a wallet are different experiences. Find out what the customer expected before changing your checkout.",
  summary: "A returning customer should be able to use supported autofill or enter their details without losing the purchase. Diagnose the missing assistance without collecting card data yourself.",
  searchTitle: "Checkout Autofill and Missing Saved Card Details",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-browser-restrictions-payment-fields", "/company/blog/microform-checkout-reopening-fields"],
  sections: [
    { id: "which-memory", title: "Whose saved information did the customer expect?" },
    { id: "the-whole-form", title: "A filled card field can leave an unfinished form" },
    { id: "keep-the-correction", title: "Let the customer correct what was remembered" },
    { id: "accept-both-paths", title: "Accept checkout with and without saved information" },
  ],
  sources: [
    { label: "MDN: Autocomplete hints and billing or shipping fields", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete" },
    { label: "Cybersource: Microform autocomplete and field events", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept/microform-integ-v2/events-v2.html" },
    { label: "Cybersource: Microform autocomplete data", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/microform-integ-next-steps.html" },
    { label: "PCI SSC: Card verification codes cannot be retained after authorization", href: "https://www.pcisecuritystandards.org/faqs/are-merchants-allowed-to-request-card-verification-codes-values-from-cardholders/" },
  ],
};
