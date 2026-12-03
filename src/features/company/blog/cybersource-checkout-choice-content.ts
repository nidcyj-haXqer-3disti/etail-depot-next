import type { BlogArticle } from "./content";

export const cybersourceCheckoutChoiceArticle: BlogArticle = {
  path: "/company/blog/cybersource-microform-unified-checkout-choice",
  title: "Choose the checkout work your business is prepared to own",
  description: "Microform and Unified Checkout put different responsibilities into a custom payment connection. Compare the supported customer experience, processing flow and maintenance work before approving a design.",
  summary: "Hosted payment fields can fit a custom page without becoming ordinary theme inputs. Decide which parts of the checkout your team will build, which the provider supplies and how the payment result reaches the order.",
  searchTitle: "Cybersource Microform vs Unified Checkout and Hosted Field Styling",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/integrate-a-payment-gateway-into-a-website", "/company/blog/payment-confirmation-pages"],
  sections: [
    { id: "name-the-deliverable", title: "Name the deliverable behind the demonstration" },
    { id: "design-within-the-boundary", title: "A hosted field has its own design boundary" },
    { id: "own-the-purchase", title: "The provider’s component does not own your order" },
    { id: "approve-the-scope", title: "Approve the supported scope before the build" },
  ],
  sources: [
    { label: "Cybersource: How Microform v2 works", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/microform-integ-how-works-v2.html" },
    { label: "Cybersource: Using a Microform transient token for payment", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/micro-getting-started-pay-card/micro-getting-started-pay-card-trans-tkn/using-transient-token-pay-card.html" },
    { label: "Cybersource: Microform v2 styling options", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/micro-v2-reference/api-reference-v2/global-v2.html" },
    { label: "Visa Acceptance Solutions: Unified Checkout overview", href: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/overview/" },
  ],
};
