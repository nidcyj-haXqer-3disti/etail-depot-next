import type { BlogArticle } from "./content";

export const businessPurchaseAuthorityArticle: BlogArticle = {
  path: "/company/blog/business-purchase-order-buyer-verification",
  title: "Who is buying on the company’s behalf?",
  description: "Before filling a business purchase order, verify who placed it, what the company approved and how it will pay. A familiar company name is only the beginning.",
  summary: "The logo is familiar and the order is valuable. Confirm the purchase through the company’s own route before those goods leave your warehouse.",
  searchTitle: "Business Purchase Orders: Verify the Buyer Before Shipping",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/b2b-payment-methods", "/company/blog/card-authorization"],
  sections: [
    { id: "outside-the-email", title: "Reach the company outside the sales conversation" },
    { id: "confirm-the-purchase", title: "Verify the purchase, without collecting a personal dossier" },
    { id: "before-the-shipment", title: "Let the confirmed agreement govern the shipment" },
  ],
  sources: [
    { label: "FBI/IC3: Business impersonation and purchase order fraud against vendors", href: "https://www.ic3.gov/PSA/2023/psa230324" },
    { label: "FBI: Independently verifying purchase requests and changes", href: "https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise" },
    { label: "FTC: Collecting only necessary business information", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
    { label: "Cybersource: The issuer’s authorization decision", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-auth.html" },
  ],
};
