import type { BlogArticle } from "./content";

export const substitutionChoiceArticle: BlogArticle = {
  path: "/company/blog/product-substitutions-before-payment",
  title: "The replacement costs the same. It may still be the wrong purchase.",
  description: "A product substitution changes what the customer receives. Make permitted alternatives, price limits and the response to unavailable stock clear before payment.",
  summary: "The store can find a replacement quickly. Whether it serves the customer’s purpose needs an answer from the purchase they actually agreed to.",
  searchTitle: "Product Substitutions: Customer Choices Before Payment",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/weighted-goods-final-payment", "/company/blog/order-summary-variants-personalization"],
  sections: [
    { id: "agree-the-alternative", title: "Let the customer define an acceptable alternative" },
    { id: "the-rest-of-the-basket", title: "One missing item can change the value of the whole basket" },
    { id: "carry-the-choice", title: "Carry the choice from checkout to the person packing" },
  ],
  sources: [
    { label: "FTC: Substitutions and delayed merchandise orders", href: "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule" },
    { label: "Target: Item substitution choices and changes to the final price", href: "https://www.target.com/help/article/000150001" },
    { label: "Trolleys: Clear purchase terms, customer agreement and the correct amount", href: "/company/legal/merchant-services#acceptance" },
  ],
};
