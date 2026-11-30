import type { BlogArticle } from "./content";

/** Archive G0144, adapted with current eCheck processing guidance. */
export const echeckClearingArticle: BlogArticle = {
  path: "/company/blog/how-long-does-it-take-an-echeck-to-clear",
  title: "How long does an eCheck take to clear?",
  description: "Once submitted for ACH processing, an eCheck debit can settle on the same or next banking day. Merchant funding can take longer because submission cutoffs and the provider’s holding period apply. A completed status or bank deposit does not remove the possibility of a later return.",
  summary: "Understand eCheck clearing times, separate ACH settlement from merchant funding and decide when to fulfill an order while monitoring returns.",
  searchTitle: "How long does an eCheck take to clear? A merchant’s guide",
  relatedPaths: ["/company/blog/how-long-do-ach-payments-take-to-process", "/company/blog/ach-debit"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "payment-status", title: "Find out what cleared means" },
    { id: "release-order", title: "Decide when to fulfill the order" },
    { id: "after-release", title: "Keep checking after fulfillment" },
  ],
  sources: [
    { label: "Nacha: ACH debit settlement timing", href: "https://www.nacha.org/content/how-ach-payments-work" },
    { label: "Authorize.net: How eCheck uses the ACH network", href: "https://support.authorize.net/knowledgebase/article/KA-04424/" },
    { label: "Cybersource: eCheck transaction statuses", href: "https://developer.cybersource.com/docs/cybs/en-us/echeck/user/all/rest/echeck-user-guide/echeck-txnprocess-overview/echeck-status.html" },
    { label: "Cybersource: eCheck settlement and holding periods", href: "https://developer.cybersource.com/docs/cybs/en-us/echeck/user/all/rest/echeck-user-guide/echeck-txnprocess-overview/echeck-txnprocess-settlement.html" },
    { label: "Cybersource: eCheck validation and returns", href: "https://developer.cybersource.com/docs/cybs/en-us/echeck/user/all/rest/echeck-user-guide/echeck-txnprocess-overview/echeck-txnprocess-settlement/echeck-txnprocess-returns.html" },
  ],
};
