import type { BlogArticle } from "./content";

export const shopifyRoundingDifferenceArticle: BlogArticle = {
  path: "/company/blog/shopify-gateway-one-cent-difference",
  title: "The missing cent needs a calculation, not a guess.",
  description: "A small difference between Shopify and payment reports can come from rounding, a changed order or the wrong comparison. Find the exact values before correcting anything.",
  summary: "Explain a one cent payment discrepancy by matching the original operation and reconstructing the order’s recorded calculation, rather than assuming every small difference is harmless rounding.",
  searchTitle: "Why Shopify and your payment gateway disagree by one cent",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/shopify-payment-test-final-amount", "/company/blog/successful-payment-wrong-amount-currency"],
  sections: [
    { id: "same-money", title: "First compare the same money" },
    { id: "where-rounding-happened", title: "Find the step that created the cent" },
    { id: "repair-the-right-record", title: "Correct the record that is actually wrong" },
  ],
  sources: [
    { label: "Shopify: US tax rounding", href: "https://help.shopify.com/en/manual/taxes/us/us-tax-manage/" },
    { label: "Cybersource: Total amount precision", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/order-info-aa/order-info-amount-details-total-amount.html" },
    { label: "Trolleys: Matching Shopify payment records", href: "/resources/shopify-gateway-integration" },
  ],
};
