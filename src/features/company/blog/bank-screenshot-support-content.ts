import type { BlogArticle } from "./content";

export const bankScreenshotSupportArticle: BlogArticle = {
  path: "/company/blog/bank-screenshots-payment-support",
  title: "Your customer’s banking app is not your payment log",
  description: "A bank screenshot can help explain a payment question, but your team should first trace its own order and gateway records. Ask only for the missing information.",
  summary: "A buyer should not have to expose their bank account because a store cannot find its own payment attempt.",
  searchTitle: "Bank Screenshots in Payment Support: Check Your Records First",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-authorization", "/company/blog/payment-api-retries"],
  sections: [
    { id: "find-your-own-record", title: "Begin with the payment your business attempted" },
    { id: "ask-a-smaller-question", title: "Ask a smaller question before requesting a picture" },
    { id: "close-the-payment-question", title: "The customer still needs an answer" },
  ],
  sources: [
    { label: "Cybersource: Transaction search identifiers and filters", href: "https://developer.cybersource.com/docs/cybs/en-us/txn-search/developer/all/rest/txn-search/txn-search-intro/txn-filtering.html" },
    { label: "Cybersource: Investigating uncertain payment results", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "FTC: Collecting and retaining only necessary personal information", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
  ],
};
