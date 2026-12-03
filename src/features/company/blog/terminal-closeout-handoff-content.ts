import type { BlogArticle } from "./content";

export const terminalCloseoutHandoffArticle: BlogArticle = {
  path: "/company/blog/terminal-closeout-settlement-handoff",
  title: "The terminal closed. Finance still needs a handoff",
  description: "A terminal closeout needs an identifiable result and an account of excluded payments. Check automatic settlement and empty batches before assuming a deposit is missing.",
  summary: "The closing shift can finish while a payment remains unfinished. Connect the terminal result, the transactions actually submitted and the person responsible for the exceptions.",
  searchTitle: "Terminal Batch Closeout, Automatic Settlement and Empty Batches",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-batch-payment-processing-works", "/company/blog/payment-settlement-and-payouts"],
  sections: [
    { id: "what-did-close", title: "What, exactly, did the closing shift finish?" },
    { id: "automatic-needs-an-owner", title: "Automatic settlement still needs an owner" },
    { id: "empty-or-unfinished", title: "An empty batch and a missing sale are different findings" },
  ],
  sources: [
    { label: "Poynt: Transactions included in a settlement batch", href: "https://support.poynt.com/hc/en-us/articles/215536528-How-does-a-merchant-settle-a-batch-of-transactions" },
    { label: "Poynt: Automatic settlement configuration and earlier manual settlement", href: "https://support.poynt.com/hc/en-us/articles/360023641413-Resellers-Auto-Settlement" },
    { label: "Fiserv: Merchant batch settings and funding support", href: "https://merchants.fiserv.com/en-us/customer-center/merchants/frequent-support-topics/" },
    { label: "Cybersource: Payment Batch Detail report", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/user/all/ebc/reporting-ug/c_Reports_Available_in_the_Business_Center/c_Payment_Batch_Detail.html" },
    { label: "Cybersource: Capture reconciliation with processor reports", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/payments-services-intro/payments-intro-processing-capture.html" },
    { label: "Cybersource: Resolving uncertain transaction results", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
