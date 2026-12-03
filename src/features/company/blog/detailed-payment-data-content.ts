import type { BlogArticle } from "./content";

export const detailedPaymentDataArticle: BlogArticle = {
  path: "/company/blog/payment-line-items-totals-product-descriptions",
  title: "Detailed payment data has to describe the purchase",
  description: "Item prices, tax, discounts and product descriptions can become inconsistent even when the checkout total looks right. Give detailed payment data an owner before sending it.",
  summary: "A payment request should describe the order the customer agreed to buy. Extra line item fields bring their own meaning, limits and acceptance checks.",
  searchTitle: "Cybersource Line Item Totals, Tax and Product Descriptions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/invalid-payment-amount-checkout", "/company/blog/p-cards-vs-credit-cards"],
  sections: [
    { id: "reconstruct-the-purchase", title: "Reconstruct the same purchase from both records" },
    { id: "short-description-real-item", title: "A shorter description must still identify the item" },
    { id: "give-the-detail-an-owner", title: "Give the detail an owner before launch" },
  ],
  sources: [
    { label: "Cybersource: Line item totals and processor scope", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-line-items-total-amount.html" },
    { label: "Cybersource: Unit price requirements", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-line-items-unit-price.html" },
    { label: "Cybersource: Line item tax treatment", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-line-items-tax-amount-request.html" },
    { label: "Cybersource: Product name limits", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-line-items-product-name.html" },
    { label: "Cybersource: Product description field", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-line-items-product-description.html" },
  ],
};
