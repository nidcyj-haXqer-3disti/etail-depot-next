import type { BlogArticle } from "./content";

export const customerFieldMappingArticle: BlogArticle = {
  path: "/company/blog/customer-names-addresses-payment-fields",
  title: "A valid address can still become a bad payment request",
  description: "A checkout can accept the customer’s name and address, then damage them on the way to the gateway. Test the mapping before asking the buyer to change correct information.",
  summary: "Long addresses, accented names, postal codes and country selections need to survive the connection between the order and the payment request.",
  searchTitle: "Customer Names, Billing Addresses and Cybersource Payment Fields",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/billing-address", "/company/blog/checkout-email-typos-corrections"],
  sections: [
    { id: "where-the-answer-changed", title: "Find where the customer’s answer changed" },
    { id: "keep-the-code-intact", title: "A postal code is an identifier" },
    { id: "optional-for-this-request", title: "Optional belongs to a particular request" },
    { id: "accept-realistic-details", title: "Approve the connection with realistic details" },
  ],
  sources: [
    { label: "W3C: Personal names and form design", href: "https://www.w3.org/International/questions/qa-personal-names" },
    { label: "Cybersource: Billing street address and processor limits", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-bill-to-address1.html" },
    { label: "Cybersource: Billing postal code formats", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-bill-to-postal-code.html" },
    { label: "Cybersource: Billing state and province codes", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-bill-to-admin-area.html" },
    { label: "Cybersource: Billing country and conditional requirements", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-bill-to-country.html" },
  ],
};
