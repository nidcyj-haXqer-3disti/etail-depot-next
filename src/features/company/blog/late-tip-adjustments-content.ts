import type { BlogArticle } from "./content";

export const lateTipAdjustmentsArticle: BlogArticle = {
  path: "/company/blog/late-tip-adjustments-payment-records",
  title: "The receipt has a tip. The payment may not.",
  description: "Late tips need a supported adjustment and a confirmed payment result. Keep written tips, entered amounts and settled payments distinct when checking expected receipts.",
  summary: "A tip written after the original card approval creates work for the closing team. The merchant needs to know what was entered, what the payment system accepted and what remains unresolved.",
  searchTitle: "Late Tip Adjustments, Settlement and Expected Merchant Funds",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-capture", "/company/blog/payment-settlement-and-payouts"],
  sections: [
    { id: "before-adjustment-closes", title: "The opportunity to adjust has its own ending" },
    { id: "follow-the-final-amount", title: "Follow the amount through the payment record" },
  ],
  sources: [
    { label: "Visa: Agreed amounts, tips and payment adjustments", href: "https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf" },
    { label: "Square: Settling payments with tips and viewing unsettled checks", href: "https://squareup.com/help/us/en/article/8375-settle-payments-and-manage-tips" },
    { label: "Clover: Tip adjustments and transaction types", href: "https://docs.clover.com/dev/docs/transaction-types" },
    { label: "Cybersource: Resolving uncertain transaction results", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
    { label: "Cybersource: Capture and processor reconciliation", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html" },
  ],
};
