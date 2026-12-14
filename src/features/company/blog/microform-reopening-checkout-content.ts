import type { BlogArticle } from "./content";

export const microformReopeningCheckoutArticle: BlogArticle = {
  path: "/company/blog/microform-checkout-reopening-fields",
  title: "A checkout that opens once has only passed its first test",
  description: "Reopening a Microform checkout can expose duplicate fields, unfinished loading and stale readiness. Test the current purchase, form requirements and payment outcome together.",
  summary: "Closing a payment panel changes what the customer can see. The application still has to account for the fields, pending work and purchase behind it.",
  searchTitle: "Microform Checkout Modals, Duplicate Fields and Restored Sessions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-field-errors-before-payment", "/company/blog/microform-domain-library-deployment"],
  sections: [
    { id: "one-current-payment-view", title: "One opening needs one current payment view" },
    { id: "three-different-checks", title: "Ready fields and a complete order are different checks" },
    { id: "return-after-a-pause", title: "A restored page can bring back yesterday’s readiness" },
    { id: "accept-the-return-journey", title: "Accept the return journey as part of checkout" },
  ],
  sources: [
    { label: "Cybersource: Microform v2 field events and lifecycle", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept/microform-integ-v2/api-reference-v2/Class--Field-v2.html" },
    { label: "Cybersource: Microform v2 loading and validation errors", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/micro-v2-reference/api-reference-v2.html" },
    { label: "MDN: Restored pages and browser page events", href: "https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event" },
    { label: "W3C: Form validation and accessible correction", href: "https://www.w3.org/WAI/tutorials/forms/validation/" },
  ],
};
