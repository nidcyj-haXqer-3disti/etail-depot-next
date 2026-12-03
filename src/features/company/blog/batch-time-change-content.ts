import type { BlogArticle } from "./content";

export const batchTimeChangeArticle: BlogArticle = {
  path: "/company/blog/changing-capture-batch-times-funding",
  title: "Moving the batch cutoff also moves the cash plan",
  description: "A later capture run or different batch cutoff can change which processing day contains your sales. Review the transition before relying on a new deposit pattern.",
  summary: "Changing a clock in the payment process can affect fulfillment, reporting and expected funding differently. Follow the affected captures through the proposed schedule before agreeing to it.",
  searchTitle: "Changing Capture and Batch Times: Merchant Funding Impact",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/how-batch-payment-processing-works", "/company/blog/payment-capture"],
  sections: [
    { id: "which-clock-moves", title: "First identify the clock being changed" },
    { id: "the-late-capture", title: "Follow the capture that crosses the boundary" },
    { id: "the-transition", title: "Give the first changed period its own explanation" },
    { id: "the-business-result", title: "Judge the change by the commitment it helps you meet" },
  ],
  sources: [
    { label: "Visa Acceptance: Cybersource batching and requesting batch time changes", href: "https://support.visaacceptance.com/knowledgebase/knowledgearticle/?code=000002044" },
    { label: "Cybersource: Payment Batch Detail report timing and batch dates", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/user/all/ebc/reporting-ug/Creating_Accessing_Downloadable_Reports/c_Modifying_Custom_Report_Subscriptions/Config_Pay_Batch_Detail_Report_Batch_Times.html" },
    { label: "Stripe: Payout frequency and funds availability are separate", href: "https://docs.stripe.com/payouts#payout-schedule" },
    { label: "Etail Depot: Accepted funding schedules and account changes", href: "/company/legal/payouts-and-reserves" },
  ],
};
