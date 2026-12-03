import type { BlogArticle } from "./content";

export const bookkeeperPaymentHandoffArticle: BlogArticle = {
  path: "/company/blog/payment-records-new-bookkeeper",
  title: "Your next bookkeeper needs more than last month’s spreadsheet",
  description: "When the person handling the books changes, keep completed payment reconciliations, their supporting records and unfinished questions usable by the person taking over.",
  summary: "A folder can arrive while the explanation stays with the person who left. Test whether the next bookkeeper can follow a completed close and continue the open work.",
  searchTitle: "Changing Bookkeepers: Payment Records and Reconciliation Handoffs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/accounting-reconciliation", "/company/blog/payment-provider-contractor-access"],
  sections: [
    { id: "reproduce-the-close", title: "Start with a close the new person can follow" },
    { id: "transfer-the-open-work", title: "Leave unfinished work with a person" },
    { id: "keep-company-control", title: "Keep access under company control" },
  ],
  sources: [
    { label: "IRS: Supporting documents behind business records", href: "https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" },
    { label: "FTC: Limiting sensitive records and access", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
    { label: "Trolleys: Account access and secure instructions", href: "/company/legal/security-policy#account-access" },
    { label: "Trolleys: Merchant and gateway account records", href: "/developers/developer-tools#account-records" },
  ],
};
