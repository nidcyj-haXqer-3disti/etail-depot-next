import type { BlogArticle } from "./content";

export const unusualOrderReleaseArticle: BlogArticle = {
  path: "/company/blog/unusual-order-review-before-fulfillment",
  title: "Before the biggest order of the week leaves",
  description: "A large first order and an urgent delivery request deserve a clear review. Connect the payment evidence, customer explanation and actual release of goods or digital value.",
  summary: "The payment is approved and the dispatch deadline is close. The unanswered questions still need an owner before the goods or digital access leave.",
  searchTitle: "Reviewing Suspicious Orders Before Shipping or Digital Delivery",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/fraud-detection-data-analytics", "/company/blog/manual-payment-override-fulfillment"],
  sections: [
    { id: "a-reason-to-review", title: "Unusual is a reason to look, not a conclusion" },
    { id: "before-value-leaves", title: "Find the moment the business gives up control" },
    { id: "close-the-question", title: "Give the customer an answer the team can act on" },
  ],
  sources: [
    { label: "Visa: Warning signs and verification of card absent purchases", href: "https://www.visa.com/en-us/support/business/fraud-protection" },
    { label: "Shopify: Fraud indicators, recommendations and eligible orders", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis" },
    { label: "Shopify: Gift card fulfillment and risk assessments", href: "https://help.shopify.com/en/manual/products/gift-card-products/modify-gift-card-settings" },
    { label: "FTC: Necessary information and access restrictions", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
  ],
};
