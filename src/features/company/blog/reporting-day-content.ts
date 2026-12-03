import type { BlogArticle } from "./content";

export const reportingDayArticle: BlogArticle = {
  path: "/company/blog/payment-reporting-day-time-zones",
  title: "Your store’s day can cross midnight",
  description: "A late trading day can span calendar dates, payment batches and month end. Compare the same activity across time zones, clock changes and export boundaries.",
  summary: "Before treating a daily difference as missing money, establish where the day starts and ends. A familiar date label can hide different groups of payments.",
  searchTitle: "Payment Reporting Days, Time Zones and Month End Cutoffs",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/transaction-details-reports", "/company/blog/how-batch-payment-processing-works"],
  sections: [
    { id: "one-evening-two-periods", title: "One evening can belong to two reporting periods" },
    { id: "translate-the-clock", title: "Translate the clock without changing the event" },
    { id: "clock-change-day", title: "A clock change can repeat an hour" },
    { id: "check-both-ends", title: "Check both ends of the period" },
  ],
  sources: [
    { label: "Cybersource: Business days, batch dates and report timing", href: "https://developer.cybersource.com/docs/cybs/en-us/reporting/user/all/ebc/reporting-ug/Creating_Accessing_Downloadable_Reports/c_Modifying_Custom_Report_Subscriptions/Config_Pay_Batch_Detail_Report_Batch_Times.html" },
    { label: "NIST: Local time, daylight saving changes and UTC offsets", href: "https://www.nist.gov/pml/time-and-frequency-division/local-time-faqs" },
    { label: "Stripe: Report interval boundaries and output time zones", href: "https://docs.stripe.com/api/reporting/report_run/create" },
    { label: "Trolleys: Merchant and gateway reconciliation", href: "/services/reconciliation" },
  ],
};
