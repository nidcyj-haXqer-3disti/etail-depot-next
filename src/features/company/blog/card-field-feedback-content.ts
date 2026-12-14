import type { BlogArticle } from "./content";

export const cardFieldFeedbackArticle: BlogArticle = {
  path: "/company/blog/card-field-errors-before-payment",
  title: "The customer is still typing. Checkout already says no.",
  description: "Card field errors should help shoppers finish checkout. Distinguish incomplete typing, correctable input, unavailable actions and a real payment decline.",
  summary: "A red field and an inactive Pay button can make an unfinished answer look like a rejected payment. Give the customer the correction the checkout actually needs.",
  searchTitle: "Card Field Validation: Useful Errors and Clear Payment Buttons",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/checkout-autofill-saved-card-fields", "/company/blog/customer-names-addresses-payment-fields"],
  sections: [
    { id: "unfinished-answer", title: "Let an unfinished answer become an answer" },
    { id: "available-correction", title: "Give the customer a correction they can make" },
    { id: "unavailable-action", title: "An unavailable button still needs an explanation" },
  ],
  sources: [
    { label: "W3C: Form feedback while typing, on focus change and after submission", href: "https://www.w3.org/WAI/tutorials/forms/notifications/" },
    { label: "W3C: Suggesting known corrections for input errors", href: "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html" },
    { label: "U.S. Web Design System: Explaining unavailable button actions", href: "https://designsystem.digital.gov/components/button/" },
  ],
};
