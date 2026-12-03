import type { BlogArticle } from "./content";

export const purchaseDataReuseArticle: BlogArticle = {
  path: "/company/blog/purchase-history-loyalty-marketing-use",
  title: "A loyalty offer should not need the whole customer file",
  description: "Before connecting purchase history to a loyalty or marketing service, decide which records the offer needs and how customer choices will follow them.",
  summary: "The business wants to thank returning customers. The new connector asks for every order. That difference deserves a decision before the first import.",
  searchTitle: "Using Purchase History for Loyalty Programs and Marketing",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/crm-payment-processing", "/company/blog/payment-receipt-email-customer-data"],
  sections: [
    { id: "what-the-offer-needs", title: "Start with the offer, then choose its records" },
    { id: "customer-choices-travel", title: "Customer choices need to travel with the connection" },
    { id: "when-the-purchase-changes", title: "A return is a useful test of the arrangement" },
  ],
  sources: [
    { label: "FTC: Privacy promises and clear explanations of data use", href: "https://www.ftc.gov/business-guidance/privacy-security" },
    { label: "FTC: Commercial email, customer relationships and marketing opt outs", href: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" },
    { label: "FTC: Keeping customer information tied to a business need", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
  ],
};
